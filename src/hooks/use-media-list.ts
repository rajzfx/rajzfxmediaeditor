'use client'

import { useState, useEffect, useCallback } from 'react'

interface MediaItem {
  id: string
  name: string
  size: number
  dimensions: string
  originalPath: string
  previewPath?: string
  createdAt: Date
}

interface VideoItem extends MediaItem {
  duration: number
}

interface MediaListResponse {
  images: MediaItem[]
  videos: VideoItem[]
}

export function useMediaList(projectId?: string, mediaType?: 'IMAGE' | 'VIDEO') {
  const [data, setData] = useState<MediaListResponse | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchMedia = useCallback(async () => {
    setIsLoading(true)
    setError(null)

    try {
      const params = new URLSearchParams()
      if (projectId) params.append('projectId', projectId)
      if (mediaType) params.append('mediaType', mediaType)

      const url = `/api/media/list${params.toString() ? `?${params.toString()}` : ''}`
      const response = await fetch(url)

      if (!response.ok) {
        throw new Error('Failed to fetch media list')
      }

      const result = await response.json()
      setData(result.data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error occurred')
    } finally {
      setIsLoading(false)
    }
  }, [projectId, mediaType])

  useEffect(() => {
    fetchMedia()
  }, [fetchMedia])

  return {
    data,
    isLoading,
    error,
    refetch: fetchMedia
  }
}
