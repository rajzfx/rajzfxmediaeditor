# AI Media Editor - Help Guide

Comprehensive guide for developers and users of AI Media Editor.

---

## Table of Contents

1. [For End Users](#for-end-users)
2. [For Developers](#for-developers)
3. [File Upload & Management](#file-upload--management)
4. [AI Tools Overview](#ai-tools-overview)
5. [Exporting Media](#exporting-media)
6. [Troubleshooting](#troubleshooting)
7. [Keyboard Shortcuts](#keyboard-shortcuts)

---

## For End Users

### Quick Start

1. **Open the Application**
   - Navigate to the application URL in your browser
   - The editor will load with the media browser on the left

2. **Upload Your First Media**
   - Click "Upload Media" button (left sidebar or center)
   - Select an image or video from your computer
   - Supported formats:
     - **Images**: JPEG, PNG, WebP, GIF, BMP, TIFF
     - **Videos**: MP4, WebM, QuickTime, AVI
   - Maximum file size: 500MB

3. **View Media in Editor**
   - Click on uploaded media in the left sidebar
   - Media will appear in the center workspace
   - View metadata: dimensions, file size, duration (for videos)

4. **Apply AI Tools**
   - Select a tool from the right sidebar
   - Click on the tool card
   - A dialog will show feature details

### Uploading Media

**How to Upload:**

1. Click "Upload Media" button
2. Select file from your computer
3. Watch upload progress bar
4. Media appears in browser when complete

**Supported Image Formats:**
- JPEG (.jpg, .jpeg)
- PNG (.png)
- WebP (.webp)
- GIF (.gif)
- BMP (.bmp)
- TIFF (.tiff)

**Supported Video Formats:**
- MP4 (.mp4)
- WebM (.webm)
- QuickTime (.mov)
- AVI (.avi)

**File Size Limits:**
- Maximum: 500MB per file
- Recommended: < 100MB for best performance
- Thumbnail automatically generated for images

**What Happens During Upload:**
1. File is validated for type and size
2. Metadata is extracted (dimensions, duration)
3. Thumbnail/preview is generated
4. File is saved to local storage
5. Database record is created
6. Media appears in browser

### Browsing Media

**Media Browser (Left Sidebar):**

- **Tabs**: Switch between Images and Videos
- **Cards**: Each media item shows:
  - Preview thumbnail
  - File name
  - Dimensions or duration
  - File size
- **Selection**: Click card to select
- **Active State**: Selected media has blue ring border

**Tips:**
- Hover over cards to see details
- Click to view in editor workspace
- Upload more by clicking "Upload Media" button

### AI Tools (Right Sidebar)

**Available Tools:**

**Image Tools:**
1. **AI Enhance** - Auto-enhance image quality
2. **AI Upscale** - Increase resolution 2x-4x
3. **Remove Background** - Smart background removal
4. **Object Inpaint** - Remove or replace objects
5. **Style Transfer** - Apply artistic styles
6. **Adjustments** - Color, contrast, exposure

**Video Tools:**
1. **AI Enhance** - Enhance video quality
2. **AI Upscale** - Increase resolution
3. **Stabilize** - Reduce camera shake
4. **Extract Frames** - Get individual frames
5. **Color Grade** - Professional color grading
6. **Effects** - Add visual effects

**How to Use:**
1. Select media in browser
2. Click tool card in right sidebar
3. Feature info dialog appears
4. Note: AI tools are under development (coming soon)

**Status Indicators:**
- Tool cards show "Feature Coming Soon" when clicked
- Tools are disabled when no media selected
- Selected tool highlighted with ring border

### Editor Workspace

**Viewing Media:**
- Selected media appears in center
- Original image/video displays
- Shows metadata at top

**Video Controls:**
- Play/Pause button
- Skip forward/backward
- Timeline at bottom
- Time display

**Operation History:**
- Shows stack of applied operations
- "Original" is base state
- All operations are non-destructive

### Exporting Media

**How to Export:**
1. Select processed media
2. Click "Export" button (bottom right)
3. Choose format and quality
4. File saves to your downloads

**Supported Export Formats:**
- Images: PNG, JPEG, WebP
- Videos: MP4, WebM
- Quality options: High, Medium, Low

---

## For Developers

### Architecture Overview

**5-Layer Architecture:**

1. **Frontend Layer** (React 19 + Next.js 16)
   - UI Components: shadcn/ui
   - State: Zustand
   - Styling: Tailwind CSS 4
   - Routing: Next.js App Router

2. **API Layer** (Next.js API Routes)
   - `/api/media/upload` - File upload
   - `/api/media/list` - List media
   - `/api/media/[id]` - Get/delete media
   - Future: `/api/image/*`, `/api/video/*`

3. **Processing Engine Layer**
   - Sharp for image operations
   - FFmpeg for video operations (planned)
   - Buffer management
   - Metadata extraction

4. **AI Orchestration Layer** (z-ai-web-dev-sdk)
   - Image Generation
   - Video Generation
   - Vision Language Model (VLM)
   - LLM for assistance
   - Speech Recognition (ASR)
   - Text-to-Speech (TTS)

5. **Storage & Data Layer**
   - Prisma ORM with SQLite
   - Local file storage
   - Cache layer (in-memory)
   - Database models for all entities

### Database Schema

**Models:**

1. **User**
   - User account information
   - Email (unique)
   - Name (optional)

2. **UserPreference**
   - User settings
   - Key-value pairs
   - Categories: ui, processing, export

3. **Project**
   - Project organization
   - Name, description
   - Foreign key to User

4. **MediaFile**
   - Uploaded media information
   - Type (IMAGE/VIDEO)
   - Metadata (dimensions, duration, size)
   - Preview path
   - Foreign key to Project

5. **MediaOperation**
   - Non-destructive operation stack
   - Operation type (enhance, upscale, etc.)
   - Parameters (JSON)
   - Model version used
   - Order in stack
   - Status (pending, processing, completed, failed, cancelled)

6. **ExportTask**
   - Export job tracking
   - Format and quality settings
   - Progress tracking
   - Status management

7. **Preset**
   - System and user-defined presets
   - Operation chains (JSON)
   - Category and version
   - Thumbnail image

8. **BatchJob**
   - Batch processing jobs
   - Multiple media IDs
   - Operations to apply
   - Progress and results

**Enums:**
- MediaType: IMAGE, VIDEO
- OperationType: ENHANCE, UPSCALE, REMOVE_BACKGROUND, INPAINT, STYLE_TRANSFER, COLOR_CORRECT, DENOISE, SHARPEN, CROP, ROTATE, RESIZE, VIDEO_ENHANCE, VIDEO_UPSCALE, STABILIZE, REMOVE_OBJECT, EXTRACT_FRAMES, ASSEMBLE_FRAMES, COLOR_GRADE, TEMPORAL_EFFECTS
- OperationStatus: PENDING, PROCESSING, COMPLETED, FAILED, CANCELLED
- ExportStatus: PENDING, PROCESSING, COMPLETED, FAILED, CANCELLED
- BatchJobStatus: PENDING, RUNNING, COMPLETED, FAILED, CANCELLED, PARTIALLY_COMPLETED

### API Endpoints

**Media Management:**

```typescript
// Upload media
POST /api/media/upload
Content-Type: multipart/form-data
Body:
  - file: File
  - projectId?: string

Response:
{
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
  error?: { code: string, message: string }
}

// List media
GET /api/media/list?projectId=xxx&mediaType=IMAGE|VIDEO

Response:
{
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
  error?: string
}

// Delete media
DELETE /api/media/[id]

Response:
{
  success: boolean
  error?: { code: string, message: string }
}

// Get media details
GET /api/media/[id]

Response:
{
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
    createdAt: Date
    operations: MediaOperation[]
    exportTasks: ExportTask[]
  }
}
```

### React Hooks

**useMediaUpload Hook:**

```typescript
import { useMediaUpload } from '@/hooks/use-media-upload'

function MyComponent() {
  const { upload, isUploading, uploadProgress, error, clearError } = useMediaUpload()

  const handleUpload = async (file: File) => {
    const result = await upload(file)
    if (result) {
      console.log('Uploaded:', result.fileName)
    }
  }

  return (
    <div>
      {isUploading && <div>Uploading... {uploadProgress}%</div>}
      {error && <div>Error: {error.message}</div>}
      <input type="file" onChange={(e) => handleUpload(e.target.files[0])} />
    </div>
  )
}
```

**useMediaList Hook:**

```typescript
import { useMediaList } from '@/hooks/use-media-list'

function MyComponent() {
  const { data, isLoading, error, refetch } = useMediaList('projectId', 'IMAGE')

  return (
    <div>
      {isLoading && <div>Loading...</div>}
      {data && (
        <ul>
          {data.images.map(img => (
            <li key={img.id}>{img.name}</li>
          ))}
        </ul>
      )}
      <button onClick={refetch}>Refresh</button>
    </div>
  )
}
```

### Custom Hooks

**Creating Custom Hooks:**

```typescript
'use client'
import { useState, useEffect, useCallback } from 'react'

export function useCustomHook<T>(initialValue: T) {
  const [value, setValue] = useState<T>(initialValue)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetch = useCallback(async () => {
    setIsLoading(true)
    setError(null)
    try {
      // Your logic here
      const response = await fetch('/api/your-endpoint')
      const data = await response.json()
      setValue(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error')
    } finally {
      setIsLoading(false)
    }
  }, [])

  const reset = useCallback(() => {
    setValue(initialValue)
    setError(null)
  }, [initialValue])

  return { value, setValue, isLoading, error, fetch, reset }
}
```

### State Management with Zustand

**Creating Stores:**

```typescript
import { create } from 'zustand'

interface MediaStore {
  selectedMedia: string | null
  setSelectedMedia: (id: string | null) => void
  uploadedFiles: MediaFile[]
  addUploadedFile: (file: MediaFile) => void
  removeUploadedFile: (id: string) => void
}

export const useMediaStore = create<MediaStore>((set) => ({
  selectedMedia: null,
  setSelectedMedia: (id) => set({ selectedMedia: id }),
  uploadedFiles: [],
  addUploadedFile: (file) => set((state) => ({
    uploadedFiles: [...state.uploadedFiles, file]
  })),
  removeUploadedFile: (id) => set((state) => ({
    uploadedFiles: state.uploadedFiles.filter(f => f.id !== id)
  }))
}))
```

### File Storage Structure

**Public Directory:**

```
public/
├── uploads/
│   ├── images/          # Original image files
│   └── videos/          # Original video files
├── processed/
│   ├── images/          # Processed images
│   ├── videos/          # Processed videos
│   └── previews/        # Thumbnails and previews
└── exports/              # Exported files
```

**File Naming:**
- Original files: `{uuid}.{extension}`
- Previews: `{uuid}_preview.webp`
- Processed: `{uuid}_processed.{extension}`
- Exports: `{filename}_exported.{extension}`

### Database Usage

**Prisma Client Setup:**

```typescript
import { db } from '@/lib/db'

// Create record
const user = await db.user.create({
  data: {
    email: 'user@example.com',
    name: 'John Doe'
  }
})

// Read records
const users = await db.user.findMany()
const user = await db.user.findUnique({
  where: { email: 'user@example.com' }
})

// Update record
const updated = await db.user.update({
  where: { id: userId },
  data: { name: 'Jane Doe' }
})

// Delete record
await db.user.delete({
  where: { id: userId }
})

// Relations
const mediaWithProject = await db.mediaFile.findMany({
  include: {
    project: true,
    operations: {
      orderBy: { order: 'asc' }
    }
  }
})
```

**Complex Queries:**

```typescript
// Media with operations and exports
const detailedMedia = await db.mediaFile.findUnique({
  where: { id: mediaId },
  include: {
    project: true,
    operations: {
      orderBy: { order: 'asc' }
    },
    exportTasks: {
      orderBy: { createdAt: 'desc' },
      take: 5
    }
  }
})

// Filtered and sorted
const recentImages = await db.mediaFile.findMany({
  where: {
    mediaType: 'IMAGE',
    createdAt: {
      gte: new Date('2024-01-01')
    }
  },
  orderBy: {
    createdAt: 'desc'
  },
  take: 20
})

// Aggregation
const projectStats = await db.mediaFile.groupBy({
  by: ['mediaType'],
  where: { projectId },
  _count: true
})
```

---

## File Upload & Management

### Upload Workflow

**Step 1: Client-Side**

```typescript
const formData = new FormData()
formData.append('file', file)
formData.append('projectId', projectId)

const response = await fetch('/api/media/upload', {
  method: 'POST',
  body: formData
})

const result = await response.json()
```

**Step 2: Server-Side Validation**

```typescript
// 1. Check file exists
if (!file) {
  return error('No file provided')
}

// 2. Validate size
if (file.size > MAX_SIZE) {
  return error('File too large')
}

// 3. Validate type
if (!ALLOWED_TYPES.includes(file.type)) {
  return error('Invalid file type')
}

// 4. Extract metadata
const metadata = await sharp(buffer).metadata()

// 5. Generate preview
const preview = await sharp(buffer)
  .resize(400, 400, { fit: 'cover' })
  .webp({ quality: 80 })
  .toBuffer()
```

**Step 3: Database Storage**

```typescript
// 1. Ensure user exists
let user = await db.user.findUnique({
  where: { email: userIdentifier }
})

if (!user) {
  user = await db.user.create({
    data: { email: userIdentifier, name: 'Default User' }
  })
}

// 2. Ensure project exists
let project = await db.project.findFirst({
  where: {
    userId: user.id,
    name: 'Default Project'
  }
})

if (!project) {
  project = await db.project.create({
    data: {
      userId: user.id,
      name: 'Default Project'
    }
  })
}

// 3. Create media record
const mediaFile = await db.mediaFile.create({
  data: {
    projectId: project.id,
    fileName: file.name,
    originalPath: `/uploads/${mediaType}/${fileId}.${extension}`,
    previewPath: previewPath,
    mediaType: 'IMAGE',
    width: metadata.width,
    height: metadata.height,
    fileSize: file.size,
    format: extension
  }
})
```

### Media File Handling

**Image Processing with Sharp:**

```typescript
import sharp from 'sharp'

// Resize
const resized = await sharp(inputBuffer)
  .resize(800, 600, { fit: 'inside' })
  .toBuffer()

// Crop
const cropped = await sharp(inputBuffer)
  .extract({ left: 0, top: 0, width: 500, height: 500 })
  .toBuffer()

// Rotate
const rotated = await sharp(inputBuffer)
  .rotate(90)
  .toBuffer()

// Compress
const compressed = await sharp(inputBuffer)
  .jpeg({ quality: 80 })
  .toBuffer()

// Metadata
const metadata = await sharp(inputBuffer).metadata()
console.log('Dimensions:', metadata.width, 'x', metadata.height)
console.log('Format:', metadata.format)
```

**Video Processing (FFmpeg - Future):**

```typescript
import { exec } from 'child_process'

// Extract frames
exec('ffmpeg -i input.mp4 -vf fps=1 out%d.png', (error) => {
  if (error) console.error(error)
})

// Resize video
exec('ffmpeg -i input.mp4 -vf scale=1280:720 output.mp4', (error) => {
  if (error) console.error(error)
})

// Extract metadata
exec('ffprobe input.mp4', (error, stdout) => {
  if (error) console.error(error)
  console.log('Metadata:', stdout)
})
```

### File Cleanup

**Delete Media:**

```typescript
// 1. Remove from database
await db.mediaFile.delete({
  where: { id: mediaId }
})

// 2. Delete files from disk
import { rm } from 'fs/promises'

await rm(originalPath)
await rm(previewPath)

// 3. Cleanup related records
// MediaOperation records cascade deleted
// ExportTask records cascade deleted
```

---

## AI Tools Overview

### Image AI Tools

**1. AI Enhance**

Purpose: Automatically improve image quality

Expected Parameters:
- Strength: 0-100 (enhancement intensity)
- Contrast: -50 to 50
- Saturation: -50 to 50
- Sharpness: 0-100

Use Cases:
- Low-light photos
- Blurry images
- Old photos needing restoration
- Quick quality boost

**2. AI Upscale**

Purpose: Increase image resolution while preserving quality

Expected Parameters:
- Scale: 2x, 4x
- Mode: 'quality' | 'speed' | 'balanced'
- Preserve details: true/false

Use Cases:
- Print preparation
- High-resolution displays
- Cropped sections
- Small to large conversion

**3. Remove Background**

Purpose: Automatically detect and remove background

Expected Parameters:
- Threshold: 0-100 (sensitivity)
- Edge smoothing: 0-100
- Color threshold: enable/disable

Use Cases:
- Product photos
- Profile pictures
- Graphic design
- Remove complex backgrounds

**4. Object Inpaint**

Purpose: Remove or replace unwanted objects

Expected Parameters:
- Mask: defined by user selection
- Fill method: 'surroundings' | 'blur' | 'color'
- Blend strength: 0-100

Use Cases:
- Remove objects
- Replace faces
- Fix blemishes
- Remove text

**5. Style Transfer**

Purpose: Apply artistic styles to images

Expected Parameters:
- Style: 'painting' | 'sketch' | 'cartoon' | 'cyberpunk' etc.
- Strength: 0-100
- Preserve details: true/false

Use Cases:
- Artistic effects
- Social media content
- Creative projects
- Brand content

**6. Adjustments**

Purpose: Manual color and exposure adjustments

Expected Parameters:
- Brightness: -100 to 100
- Contrast: -100 to 100
- Saturation: -100 to 100
- Exposure: -2.0 to 2.0

Use Cases:
- Fine-tuning
- Color correction
- Fix lighting
- Professional editing

### Video AI Tools

**1. AI Enhance**

Purpose: Enhance video quality frame-by-frame

Expected Parameters:
- Quality level: Low/Medium/High
- Noise reduction: 0-100
- Sharpness: 0-100

Use Cases:
- Low-quality video
- Old footage
- Compressed video
- Quality improvement

**2. AI Upscale**

Purpose: Increase video resolution

Expected Parameters:
- Scale: 2x, 4x
- Interpolation: 'bilinear' | 'bicubic' | 'lanczos'
- Temporal smoothing: true/false

Use Cases:
- HD to 4K conversion
- Small video scaling
- Social media optimization
- Archive restoration

**3. Stabilize**

Purpose: Reduce camera shake

Expected Parameters:
- Smoothing: 0-100
- Crop: true/false
- Horizon detection: true/false

Use Cases:
- Handheld footage
- Action shots
- Drone footage
- Smartphone videos

**4. Extract Frames**

Purpose: Extract individual frames from video

Expected Parameters:
- Frame rate: 1-60 fps
- Format: 'png' | 'jpg'
- Quality: 1-100

Use Cases:
- Stop motion
- Frame analysis
- Thumbnail creation
- Poster generation

**5. Color Grade**

Purpose: Professional color grading

Expected Parameters:
- Color temperature: 2000K-10000K
- Tint: -100 to 100
- Contrast: -100 to 100
- Saturation: -100 to 100

Use Cases:
- Cinematic look
- Color correction
- Mood adjustment
- Professional grading

**6. Effects**

Purpose: Add visual effects

Expected Parameters:
- Effect type: 'vignette' | 'blur' | 'sharpen' etc.
- Intensity: 0-100
- Duration: start-end timestamps

Use Cases:
- Creative editing
- Social media
- Promotional videos
- Artistic effects

---

## Exporting Media

### Export Formats

**Image Export Options:**
- PNG: Lossless, transparency support
- JPEG: Lossy, smaller file size
- WebP: Modern format, good compression
- TIFF: Professional, layered (planned)

**Video Export Options:**
- MP4: Widely compatible
- WebM: Open source, modern
- MOV: Apple compatibility

**Quality Settings:**
- High: Best quality, larger files
- Medium: Balanced quality and size
- Low: Smaller files, lower quality

### Export Workflow

```typescript
// 1. Prepare export task
const exportTask = await db.exportTask.create({
  data: {
    mediaFileId,
    exportPath: `/exports/${filename}`,
    format: selectedFormat,
    quality: selectedQuality,
    status: 'PENDING'
  }
})

// 2. Process media
const processed = await processMedia(mediaFile, settings)

// 3. Save result
await writeFile(exportPath, processed)

// 4. Update task
await db.exportTask.update({
  where: { id: exportTask.id },
  data: {
    status: 'COMPLETED',
    completedAt: new Date(),
    fileSize: processed.length
  }
})
```

---

## Troubleshooting

### Upload Issues

**Problem: Upload fails silently**

Solution:
- Check browser console for errors
- Verify file type is supported
- Check file size < 500MB
- Try a different file

**Problem: "No file provided" error**

Solution:
- Ensure file is selected
- Check file input is working
- Verify file exists before upload

**Problem: Upload stuck at 100%

Solution:
- Check API response
- Look for network errors
- Refresh page and try again

### Media Not Appearing

**Problem: Media doesn't show after upload**

Solution:
- Check dev logs for errors
- Verify database connection
- Check file permissions
- Clear browser cache

**Problem: Preview not generating**

Solution:
- Ensure Sharp is installed
- Check image format compatibility
- Verify disk space
- Check error logs

### AI Tools Not Responding

**Problem: Tools don't work when clicked**

Solution:
- Ensure media is selected first
- Check if feature is "Coming Soon"
- Verify internet connection (for AI)
- Check browser console

### Database Issues

**Problem: Prisma foreign key errors**

Solution:
- Ensure user exists before creating project
- Check for orphaned records
- Run migrations: `bun run db:push`
- Reset database: `bun run db:reset`

**Problem: Database locked**

Solution:
- Close all database connections
- Restart development server
- Check for long-running transactions
- Clear any locks

### Performance Issues

**Problem: Slow upload speed**

Solution:
- Check network speed
- Compress large files before upload
- Reduce file size if possible
- Use wired connection if available

**Problem: Out of memory errors**

Solution:
- Process files one at a time
- Reduce concurrent operations
- Increase system memory
- Process in chunks for large files

---

## Keyboard Shortcuts

**Planned Shortcuts (Future):**
- `Ctrl/Cmd + U` - Upload media
- `Ctrl/Cmd + S` - Save project
- `Ctrl/Cmd + E` - Export
- `Ctrl/Cmd + Z` - Undo last operation
- `Ctrl/Cmd + Shift + Z` - Redo
- `Delete` - Delete selected media
- `Escape` - Deselect media

---

## API Response Codes

**Success Codes:**
- 200: Request successful
- 201: Resource created

**Error Codes:**
- 400: Bad request (validation error)
- 404: Resource not found
- 500: Server error
- 503: Service unavailable

**Error Response Format:**

```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human-readable error message",
    "details": {}
  }
}
```

**Common Error Codes:**
- `NO_FILE`: No file provided
- `FILE_TOO_LARGE`: File exceeds size limit
- `INVALID_FILE_TYPE`: Unsupported file type
- `UPLOAD_ERROR`: Failed to process upload
- `NOT_FOUND`: Resource doesn't exist
- `DELETE_ERROR`: Failed to delete resource

---

## Security Considerations

**For Developers:**

1. **File Validation**
   - Always validate MIME type
   - Check file magic bytes
   - Limit file sizes
   - Sanitize filenames

2. **Database Security**
   - Use parameterized queries (Prisma handles this)
   - Never concatenate SQL strings
   - Validate foreign key relationships
   - Use transactions for multi-step operations

3. **API Security**
   - Validate all inputs
   - Use HTTPS in production
   - Implement rate limiting
   - Add CORS headers if needed

4. **File Storage Security**
   - Store uploads outside web root
   - Generate unique filenames
   - Validate file paths
   - Don't execute uploaded files

---

## Performance Optimization

**For Developers:**

1. **Image Processing**
   - Use streams for large files
   - Process in chunks
   - Cache frequent operations
   - Use WebP for thumbnails

2. **Database Queries**
   - Select only needed fields
   - Use indexes (already in schema)
   - Limit result sets
   - Implement pagination

3. **API Responses**
   - Compress responses
   - Use HTTP caching headers
   - Implement lazy loading
   - Debounce expensive operations

4. **Client-Side**
   - Lazy load media lists
   - Use virtual scrolling for long lists
   - Implement code splitting
   - Cache API responses

---

## Contributing

**Adding New Features:**

1. Create feature branch
2. Implement feature
3. Add tests (if applicable)
4. Update documentation
5. Submit pull request

**Coding Standards:**
- Follow TypeScript strict mode
- Use ESLint rules
- Write clean, readable code
- Add comments for complex logic
- Update CHANGELOG.md

---

## Support & Resources

**Documentation:**
- README.md - Quick start guide
- CHANGELOG.md - Version history
- ARCHITECTURE.md - System design
- HELP.md - This comprehensive guide
- FAQ.md - Common questions

**Repository:**
- GitHub: https://github.com/rajzfx/rajzfxmediaeditor
- Issues: Report bugs and feature requests

**External Resources:**
- Next.js: https://nextjs.org/docs
- Prisma: https://www.prisma.io/docs
- Tailwind CSS: https://tailwindcss.com/docs
- shadcn/ui: https://ui.shadcn.com

---

**Last Updated**: 2026-01-25
