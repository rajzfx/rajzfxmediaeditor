import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

interface ListResponse {
  success: boolean
  data?: {
    images: Array<{
      id: string
      name: string
      size: number
      dimensions: string
      originalPath: string
      previewPath?: string
      createdAt: Date
    }>
    videos: Array<{
      id: string
      name: string
      size: number
      duration: number
      dimensions: string
      originalPath: string
      previewPath?: string
      createdAt: Date
    }>
  }
  error?: {
    code: string
    message: string
    details?: any
  }
}

export async function GET(req: NextRequest) {
  try {
    const searchParams = req.nextUrl.searchParams
    const projectId = searchParams.get('projectId')
    const mediaType = searchParams.get('mediaType') as 'IMAGE' | 'VIDEO' | null

    const where: any = {}
    if (projectId) {
      where.projectId = projectId
    }
    if (mediaType) {
      where.mediaType = mediaType
    }

    const mediaFiles = await db.mediaFile.findMany({
      where,
      orderBy: {
        createdAt: 'desc'
      }
    })

    const images = mediaFiles
      .filter(m => m.mediaType === 'IMAGE')
      .map(m => ({
        id: m.id,
        name: m.fileName,
        size: m.fileSize,
        dimensions: m.width && m.height ? `${m.width}x${m.height}` : 'Unknown',
        originalPath: m.originalPath,
        previewPath: m.previewPath,
        createdAt: m.createdAt
      }))

    const videos = mediaFiles
      .filter(m => m.mediaType === 'VIDEO')
      .map(m => ({
        id: m.id,
        name: m.fileName,
        size: m.fileSize,
        duration: m.duration || 0,
        dimensions: m.width && m.height ? `${m.width}x${m.height}` : 'Unknown',
        originalPath: m.originalPath,
        previewPath: m.previewPath,
        createdAt: m.createdAt
      }))

    return NextResponse.json({
      success: true,
      data: { images, videos }
    } as ListResponse)

  } catch (error) {
    console.error('Error listing media files:', error)
    return NextResponse.json({
      success: false,
      error: {
        code: 'LIST_ERROR',
        message: 'Failed to list media files',
        details: error instanceof Error ? error.message : 'Unknown error'
      }
    } as ListResponse, { status: 500 })
  }
}
