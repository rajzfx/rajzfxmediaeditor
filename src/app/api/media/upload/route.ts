import { NextRequest, NextResponse } from 'next/server'
import { writeFile, mkdir } from 'fs/promises'
import { existsSync } from 'fs'
import { join } from 'path'
import { v4 as uuidv4 } from 'uuid'
import sharp from 'sharp'
import { db } from '@/lib/db'

const MAX_FILE_SIZE = 500 * 1024 * 1024 // 500MB
const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/bmp', 'image/tiff']
const ALLOWED_VIDEO_TYPES = ['video/mp4', 'video/webm', 'video/quicktime', 'video/x-msvideo']

interface UploadResponse {
  success: boolean
  data?: {
    id: string
    fileName: string
    originalPath: string
    previewPath?: string
    mediaType: 'IMAGE' | 'VIDEO'
    width?: number
    height?: number
    duration?: number
    fileSize: number
    format: string
  }
  error?: {
    code: string
    message: string
    details?: any
  }
}

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData()
    const file = formData.get('file') as File
    const projectId = formData.get('projectId') as string

    if (!file) {
      return NextResponse.json({
        success: false,
        error: {
          code: 'NO_FILE',
          message: 'No file provided'
        }
      } as UploadResponse, { status: 400 })
    }

    // Validate file size
    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json({
        success: false,
        error: {
          code: 'FILE_TOO_LARGE',
          message: `File size exceeds maximum of ${MAX_FILE_SIZE / 1024 / 1024}MB`
        }
      } as UploadResponse, { status: 400 })
    }

    // Validate file type
    const fileType = file.type
    const isImage = ALLOWED_IMAGE_TYPES.includes(fileType)
    const isVideo = ALLOWED_VIDEO_TYPES.includes(fileType)

    if (!isImage && !isVideo) {
      return NextResponse.json({
        success: false,
        error: {
          code: 'INVALID_FILE_TYPE',
          message: 'File type not supported',
          details: { allowedTypes: [...ALLOWED_IMAGE_TYPES, ...ALLOWED_VIDEO_TYPES] }
        }
      } as UploadResponse, { status: 400 })
    }

    // Generate unique ID and paths
    const fileId = uuidv4()
    const fileExtension = file.name.split('.').pop() || (isImage ? 'jpg' : 'mp4')
    const mediaType: 'IMAGE' | 'VIDEO' = isImage ? 'IMAGE' : 'VIDEO'

    // Ensure upload directories exist
    const uploadsDir = join(process.cwd(), 'public', 'uploads', mediaType.toLowerCase())
    if (!existsSync(uploadsDir)) {
      await mkdir(uploadsDir, { recursive: true })
    }

    const processedDir = join(process.cwd(), 'public', 'processed', mediaType.toLowerCase())
    if (!existsSync(processedDir)) {
      await mkdir(processedDir, { recursive: true })
    }

    const originalPath = join(uploadsDir, `${fileId}.${fileExtension}`)

    // Save file to disk
    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)
    await writeFile(originalPath, buffer)

    let width: number | undefined
    let height: number | undefined
    let duration: number | undefined
    let previewPath: string | undefined

    // Extract metadata
    if (isImage) {
      try {
        const metadata = await sharp(buffer).metadata()
        width = metadata.width
        height = metadata.height

        // Generate preview image (thumbnail)
        const previewDir = join(process.cwd(), 'public', 'processed', 'previews')
        if (!existsSync(previewDir)) {
          await mkdir(previewDir, { recursive: true })
        }
        previewPath = `/processed/previews/${fileId}_preview.webp`
        const previewFullPath = join(process.cwd(), 'public', previewPath)

        await sharp(buffer)
          .resize(400, 400, { fit: 'cover' })
          .webp({ quality: 80 })
          .toFile(previewFullPath)
      } catch (error) {
        console.error('Error extracting image metadata:', error)
      }
    } else {
      // For videos, we would use FFmpeg to get metadata
      // For now, set default values
      width = 1920
      height = 1080
      duration = 0
    }

    // Get or create project
    let currentProjectId = projectId
    if (!currentProjectId) {
      // Create or get default user first
      let defaultUser = await db.user.findUnique({
        where: { email: 'default-user@example.com' }
      })

      if (!defaultUser) {
        defaultUser = await db.user.create({
          data: {
            email: 'default-user@example.com',
            name: 'Default User'
          }
        })
      }

      // Check if default project exists for this user
      const existingProject = await db.project.findFirst({
        where: {
          userId: defaultUser.id,
          name: 'Default Project'
        }
      })

      if (existingProject) {
        currentProjectId = existingProject.id
      } else {
        // Create a default project if none provided
        const project = await db.project.create({
          data: {
            name: 'Default Project',
            description: 'Auto-created project',
            userId: defaultUser.id
          }
        })
        currentProjectId = project.id
      }
    }

    // Create media file record in database
    const mediaFile = await db.mediaFile.create({
      data: {
        id: fileId,
        projectId: currentProjectId,
        fileName: file.name,
        originalPath: `/uploads/${mediaType.toLowerCase()}/${fileId}.${fileExtension}`,
        previewPath: previewPath,
        mediaType,
        width,
        height,
        duration,
        fileSize: file.size,
        format: fileExtension
      }
    })

    return NextResponse.json({
      success: true,
      data: {
        id: mediaFile.id,
        fileName: mediaFile.fileName,
        originalPath: mediaFile.originalPath,
        previewPath: mediaFile.previewPath,
        mediaType: mediaFile.mediaType,
        width: mediaFile.width,
        height: mediaFile.height,
        duration: mediaFile.duration,
        fileSize: mediaFile.fileSize,
        format: mediaFile.format || ''
      }
    } as UploadResponse)

  } catch (error) {
    console.error('Error uploading file:', error)
    return NextResponse.json({
      success: false,
      error: {
        code: 'UPLOAD_ERROR',
        message: 'Failed to upload file',
        details: error instanceof Error ? error.message : 'Unknown error'
      }
    } as UploadResponse, { status: 500 })
  }
}
