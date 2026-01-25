'use client'

import { useState, useCallback } from 'react'

interface UploadResult {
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

interface UploadError {
  code: string
  message: string
  details?: any
}

export function useMediaUpload() {
  const [isUploading, setIsUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [error, setError] = useState<UploadError | null>(null)

  const upload = useCallback(async (file: File, projectId?: string): Promise<UploadResult | null> => {
    setIsUploading(true)
    setUploadProgress(0)
    setError(null)

    try {
      const formData = new FormData()
      formData.append('file', file)
      if (projectId) {
        formData.append('projectId', projectId)
      }

      // Simulate progress (in a real app, you'd use XMLHttpRequest for progress tracking)
      const progressInterval = setInterval(() => {
        setUploadProgress(prev => Math.min(prev + 10, 90))
      }, 200)

      const response = await fetch('/api/media/upload', {
        method: 'POST',
        body: formData
      })

      clearInterval(progressInterval)

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error?.message || 'Upload failed')
      }

      setUploadProgress(100)

      const data = await response.json()
      return data.data
    } catch (err) {
      const uploadError: UploadError = {
        code: 'UPLOAD_FAILED',
        message: err instanceof Error ? err.message : 'Unknown error occurred'
      }
      setError(uploadError)
      return null
    } finally {
      setIsUploading(false)
      setUploadProgress(0)
    }
  }, [])

  return {
    upload,
    isUploading,
    uploadProgress,
    error,
    clearError: () => setError(null)
  }
}
