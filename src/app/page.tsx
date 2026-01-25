'use client'

import { useState, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger } from '@/components/ui/dialog'
import {
  Image as ImageIcon,
  Video,
  Upload,
  Sparkles,
  Scissors,
  Layers,
  Palette,
  Wand2,
  Download,
  Settings,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Maximize2,
  Sliders,
  History,
  FolderOpen
} from 'lucide-react'
import { useMediaUpload } from '@/hooks/use-media-upload'
import { useMediaList } from '@/hooks/use-media-list'

export default function Home() {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [selectedMedia, setSelectedMedia] = useState<string | null>(null)
  const [selectedTool, setSelectedTool] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState<'images' | 'videos'>('images')
  const [isProcessing, setIsProcessing] = useState(false)
  const [processingProgress, setProcessingProgress] = useState(0)
  const [showComingSoon, setShowComingSoon] = useState(false)
  const [comingSoonTool, setComingSoonTool] = useState<{ name: string; description: string } | null>(null)

  const { upload, isUploading, uploadProgress, error: uploadError } = useMediaUpload()
  const { data: mediaData, isLoading: isLoadingMedia, refetch: refetchMedia } = useMediaList()

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files || files.length === 0) return

    const file = files[0]
    const result = await upload(file)

    if (result) {
      // Refresh media list
      refetchMedia()
      // Select the newly uploaded media
      setSelectedMedia(result.id)
    }
  }

  const handleUploadClick = () => {
    fileInputRef.current?.click()
  }

  const handleToolClick = (tool: any) => {
    if (!selectedMedia) {
      return
    }

    // Show coming soon dialog for now
    setComingSoonTool({ name: tool.name, description: tool.description })
    setShowComingSoon(true)
    setSelectedTool(tool.id)
  }

  const handleOpenProject = () => {
    // Placeholder for project management
    alert('Project management coming soon! This will allow you to create multiple projects and organize your media.')
  }
  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 B'
    const k = 1024
    const sizes = ['B', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return `${(bytes / Math.pow(k, i)).toFixed(1)} ${sizes[i]}`
  }

  const formatDuration = (seconds: number): string => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const imageTools = [
    { id: 'enhance', name: 'AI Enhance', icon: Sparkles, description: 'Auto-enhance image quality' },
    { id: 'upscale', name: 'AI Upscale', icon: Maximize2, description: 'Increase resolution 2x-4x' },
    { id: 'bg-remove', name: 'Remove Background', icon: Scissors, description: 'Smart background removal' },
    { id: 'inpaint', name: 'Object Inpaint', icon: Wand2, description: 'Remove or replace objects' },
    { id: 'style', name: 'Style Transfer', icon: Palette, description: 'Apply artistic styles' },
    { id: 'adjust', name: 'Adjustments', icon: Sliders, description: 'Color, contrast, exposure' },
  ]

  const videoTools = [
    { id: 'enhance', name: 'AI Enhance', icon: Sparkles, description: 'Enhance video quality' },
    { id: 'upscale', name: 'AI Upscale', icon: Maximize2, description: 'Increase resolution' },
    { id: 'stabilize', name: 'Stabilize', icon: Layers, description: 'Reduce camera shake' },
    { id: 'frames', name: 'Extract Frames', icon: ImageIcon, description: 'Get individual frames' },
    { id: 'color', name: 'Color Grade', icon: Palette, description: 'Professional color grading' },
    { id: 'effects', name: 'Effects', icon: Wand2, description: 'Add visual effects' },
  ]

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold">AI Media Editor</h1>
              <p className="text-xs text-muted-foreground">Local-first AI-powered editing</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={handleOpenProject}>
              <FolderOpen className="w-4 h-4 mr-2" />
              Open Project
            </Button>
            <Button size="sm">
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex overflow-hidden">
        {/* Left Sidebar - Media Browser */}
        <aside className="w-72 border-r bg-card/30 flex flex-col">
          <div className="p-4 border-b">
            <h2 className="font-semibold mb-3 flex items-center gap-2">
              <Layers className="w-4 h-4" />
              Media Browser
            </h2>
            <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as 'images' | 'videos')}>
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="images" className="gap-1.5">
                  <ImageIcon className="w-3.5 h-3.5" />
                  Images
                </TabsTrigger>
                <TabsTrigger value="videos" className="gap-1.5">
                  <Video className="w-3.5 h-3.5" />
                  Videos
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          <ScrollArea className="flex-1 p-4">
            <div className="space-y-2">
              {isLoadingMedia ? (
                <div className="text-center py-8 text-sm text-muted-foreground">
                  Loading media...
                </div>
              ) : mediaData && (activeTab === 'images' ? mediaData.images : mediaData.videos).length > 0 ? (
                (activeTab === 'images' ? mediaData.images : mediaData.videos).map((media) => (
                  <Card
                    key={media.id}
                    className={`cursor-pointer transition-all hover:shadow-md ${
                      selectedMedia === media.id ? 'ring-2 ring-primary' : ''
                    }`}
                    onClick={() => setSelectedMedia(media.id)}
                  >
                    <CardContent className="p-3">
                      <div className="aspect-video bg-muted rounded-md mb-2 flex items-center justify-center overflow-hidden">
                        {media.previewPath ? (
                          <img
                            src={media.previewPath}
                            alt={media.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="flex items-center justify-center w-full h-full">
                            {activeTab === 'images' ? (
                              <ImageIcon className="w-8 h-8 text-muted-foreground" />
                            ) : (
                              <Video className="w-8 h-8 text-muted-foreground" />
                            )}
                          </div>
                        )}
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-medium truncate pr-2">{media.name}</p>
                          <Badge variant="secondary" className="text-xs">
                            {activeTab === 'images' ? media.dimensions : formatDuration((media as any).duration)}
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground">{formatFileSize(media.size)}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))
              ) : (
                <div className="text-center py-8 text-sm text-muted-foreground">
                  No {activeTab} uploaded yet
                </div>
              )}
            </div>
          </ScrollArea>

          <div className="p-4 border-t">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*,video/*"
              onChange={handleFileSelect}
              className="hidden"
            />
            <Button
              className="w-full"
              size="default"
              onClick={handleUploadClick}
              disabled={isUploading}
            >
              <Upload className="w-4 h-4 mr-2" />
              {isUploading ? `Uploading... ${uploadProgress}%` : 'Upload Media'}
            </Button>
            {isUploading && (
              <Progress value={uploadProgress} className="mt-2 h-1" />
            )}
            {uploadError && (
              <p className="text-xs text-destructive mt-2">{uploadError.message}</p>
            )}
          </div>
        </aside>

        {/* Center - Editor Workspace */}
        <section className="flex-1 flex flex-col min-w-0">
          {/* Editor Canvas */}
          <div className="flex-1 flex items-center justify-center p-6 bg-muted/30">
            {selectedMedia ? (
              <div className="relative group w-full max-w-4xl">
                {(() => {
                  const media = mediaData?.images.find(m => m.id === selectedMedia) ||
                                 mediaData?.videos.find(m => m.id === selectedMedia)
                  return media ? (
                    <Card className="shadow-2xl">
                      <CardContent className="p-0">
                        <div className="aspect-video bg-black/5 rounded-lg flex items-center justify-center min-w-[600px] min-h-[400px] overflow-hidden">
                          {activeTab === 'images' && media.previewPath ? (
                            <img
                              src={media.originalPath}
                              alt={media.name}
                              className="w-full h-full object-contain"
                            />
                          ) : (
                            <div className="text-center space-y-3">
                              <div className="w-20 h-20 mx-auto rounded-full bg-muted flex items-center justify-center">
                                {activeTab === 'images' ? (
                                  <ImageIcon className="w-10 h-10 text-muted-foreground" />
                                ) : (
                                  <Video className="w-10 h-10 text-muted-foreground" />
                                )}
                              </div>
                              <div>
                                <p className="font-medium">Media Selected</p>
                                <p className="text-sm text-muted-foreground">{media.name}</p>
                              </div>
                              <Button size="sm" variant="outline">
                                <Play className="w-4 h-4 mr-2" />
                                Preview
                              </Button>
                            </div>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ) : null
                })()}

                {/* Floating Controls */}
                {activeTab === 'videos' && (
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-background/90 backdrop-blur-sm px-4 py-2 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <SkipBack className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <Play className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <SkipForward className="w-4 h-4" />
                    </Button>
                    <Separator orientation="vertical" className="h-6 mx-1" />
                    <span className="text-sm font-medium">0:00 / 2:30</span>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center space-y-4">
                <div className="w-32 h-32 mx-auto rounded-full bg-muted flex items-center justify-center">
                  <Upload className="w-16 h-16 text-muted-foreground" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-1">No Media Selected</h3>
                  <p className="text-muted-foreground mb-4">
                    Upload or select media to start editing
                  </p>
                  <Button size="lg" onClick={handleUploadClick} disabled={isUploading}>
                    <Upload className="w-5 h-5 mr-2" />
                    {isUploading ? `Uploading... ${uploadProgress}%` : 'Upload Media'}
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* Processing Progress */}
          {isProcessing && (
            <div className="border-t bg-card/50 p-4">
              <div className="max-w-2xl mx-auto space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">Processing...</span>
                  <span className="text-muted-foreground">{processingProgress}%</span>
                </div>
                <Progress value={processingProgress} className="h-2" />
              </div>
            </div>
          )}

          {/* Timeline (for videos) */}
          {activeTab === 'videos' && selectedMedia && (
            <div className="border-t bg-card/30 p-4">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <SkipBack className="w-4 h-4" />
                  </Button>
                  <Button size="icon" className="h-9 w-9">
                    {isProcessing ? (
                      <Pause className="w-4 h-4" />
                    ) : (
                      <Play className="w-4 h-4 ml-0.5" />
                    )}
                  </Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <SkipForward className="w-4 h-4" />
                  </Button>
                </div>
                <div className="flex-1 h-12 bg-muted rounded-lg flex items-center px-4">
                  <div className="w-full h-1 bg-muted-foreground/20 rounded overflow-hidden">
                    <div className="h-full w-1/3 bg-primary rounded-full" />
                  </div>
                </div>
                <span className="text-sm font-mono">0:50 / 2:30</span>
              </div>
            </div>
          )}
        </section>

        {/* Right Sidebar - Tools Panel */}
        <aside className="w-80 border-l bg-card/30 flex flex-col">
          <div className="p-4 border-b">
            <h2 className="font-semibold mb-1 flex items-center gap-2">
              <Wand2 className="w-4 h-4" />
              AI Tools
            </h2>
            <p className="text-xs text-muted-foreground">Select an AI operation</p>
          </div>

          <ScrollArea className="flex-1 p-4">
            <div className="space-y-3">
              {(activeTab === 'images' ? imageTools : videoTools).map((tool) => (
                <Card
                  key={tool.id}
                  className={`cursor-pointer transition-all hover:shadow-md hover:border-primary/50 ${
                    !selectedMedia ? 'opacity-50 cursor-not-allowed' : ''
                  } ${selectedTool === tool.id ? 'ring-2 ring-primary' : ''}`}
                  onClick={() => handleToolClick(tool)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                        <tool.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-sm mb-1">{tool.name}</h3>
                        <p className="text-xs text-muted-foreground">{tool.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </ScrollArea>

          <Separator />

          <div className="p-4 border-t">
            <h3 className="font-semibold mb-3 flex items-center gap-2">
              <History className="w-4 h-4" />
              Operation History
            </h3>
            <div className="space-y-2">
              <div className="flex items-center justify-between p-2 rounded bg-muted/50">
                <span className="text-sm">Original</span>
                <Badge variant="secondary" className="text-xs">Base</Badge>
              </div>
            </div>
          </div>

          <Separator />

          <div className="p-4 border-t">
            <Button className="w-full" variant="outline" disabled={!selectedMedia}>
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </div>
        </aside>
      </main>

      {/* Coming Soon Dialog */}
      <Dialog open={showComingSoon} onOpenChange={setShowComingSoon}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Feature Coming Soon</DialogTitle>
            <DialogDescription>
              {comingSoonTool && (
                <div className="space-y-2">
                  <div>
                    <span className="font-semibold">Feature:</span> {comingSoonTool.name}
                  </div>
                  <div>
                    <span className="font-semibold">Description:</span> {comingSoonTool.description}
                  </div>
                  <div className="text-sm text-muted-foreground pt-2">
                    This AI-powered feature is currently under development and will be available in an upcoming release. 
                    Stay tuned for updates!
                  </div>
                </div>
              )}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button onClick={() => setShowComingSoon(false)}>Got it</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Footer */}
      <footer className="border-t bg-card/50 backdrop-blur-sm py-3 px-4 mt-auto">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-4 text-muted-foreground">
            <span>Local processing enabled</span>
            <span>•</span>
            <span>GPU ready</span>
          </div>
          <div className="flex items-center gap-4">
            <Badge variant="outline" className="gap-1.5">
              <div className="w-2 h-2 rounded-full bg-green-500" />
              System Ready
            </Badge>
            <span className="text-muted-foreground">v1.0.0</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
