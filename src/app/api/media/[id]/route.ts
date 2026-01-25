import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { rm } from 'fs/promises'
import { join } from 'path'

interface DeleteResponse {
  success: boolean
  error?: {
    code: string
    message: string
    details?: any
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params

    // Get media file from database
    const mediaFile = await db.mediaFile.findUnique({
      where: { id }
    })

    if (!mediaFile) {
      return NextResponse.json({
        success: false,
        error: {
          code: 'NOT_FOUND',
          message: 'Media file not found'
        }
      } as DeleteResponse, { status: 404 })
    }

    // Delete the file from disk
    const fullPath = join(process.cwd(), 'public', mediaFile.originalPath)
    try {
      await rm(fullPath)
    } catch (error) {
      console.error('Error deleting file from disk:', error)
      // Continue with database deletion even if file deletion fails
    }

    // Delete preview if exists
    if (mediaFile.previewPath) {
      const previewFullPath = join(process.cwd(), 'public', mediaFile.previewPath)
      try {
        await rm(previewFullPath)
      } catch (error) {
        console.error('Error deleting preview file:', error)
      }
    }

    // Delete from database (this will cascade delete related operations and export tasks)
    await db.mediaFile.delete({
      where: { id }
    })

    return NextResponse.json({
      success: true
    } as DeleteResponse)

  } catch (error) {
    console.error('Error deleting media file:', error)
    return NextResponse.json({
      success: false,
      error: {
        code: 'DELETE_ERROR',
        message: 'Failed to delete media file',
        details: error instanceof Error ? error.message : 'Unknown error'
      }
    } as DeleteResponse, { status: 500 })
  }
}

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params

    const mediaFile = await db.mediaFile.findUnique({
      where: { id },
      include: {
        operations: {
          orderBy: { order: 'asc' }
        },
        exportTasks: {
          orderBy: { createdAt: 'desc' },
          take: 5
        }
      }
    })

    if (!mediaFile) {
      return NextResponse.json({
        success: false,
        error: {
          code: 'NOT_FOUND',
          message: 'Media file not found'
        }
      }, { status: 404 })
    }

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
        format: mediaFile.format,
        createdAt: mediaFile.createdAt,
        operations: mediaFile.operations,
        exportTasks: mediaFile.exportTasks
      }
    })

  } catch (error) {
    console.error('Error getting media file:', error)
    return NextResponse.json({
      success: false,
      error: {
        code: 'GET_ERROR',
        message: 'Failed to get media file',
        details: error instanceof Error ? error.message : 'Unknown error'
      }
    }, { status: 500 })
  }
}
