# AI Image and Video Editor - Architecture Documentation

## 1. Project Scope Definition

### Locked Scope
**Primary Objective**: A local-first AI tool for image and video editing.

**Core Principles**:
- **Offline-capable by default**: Core functionality works without internet connectivity
- **Privacy-preserving**: All media processing happens locally on user machines
- **Optimized for on-device execution**: Leverages local GPU/CPU acceleration
- **Target Users**: Creators, developers, and power users who need professional-grade AI editing capabilities

**Exclusions**:
- No cloud-only dependency for core functionality (cloud APIs may be used optionally)
- No real-time collaboration features (initially)
- No social sharing or publishing integrations (initially)

---

## 2. Core AI Features

### 2.1 Image Editing Capabilities

**Enhancement Operations**:
- Automatic brightness/contrast/saturation optimization
- Noise reduction and denoising
- Sharpness enhancement
- Color grading and correction

**Upscaling**:
- AI-powered super-resolution (2x, 4x, 8x)
- Edge-preserving upscaling
- Detail reconstruction for low-resolution images

**Background Operations**:
- Automatic background removal
- Background replacement
- Background blur/blur effects
- Transparent PNG generation

**Object Manipulation**:
- Object detection and segmentation
- Object removal (inpainting)
- Object addition (AI generation)
- Object replacement

**Style Transfer**:
- Artistic style application
- Neural style transfer
- Color palette transfer
- Texture synthesis

**Additional Features**:
- Face enhancement and restoration
- Text removal (inpainting)
- Blemish removal
- Lens correction

### 2.2 Video Editing Capabilities

**Frame-Level Processing**:
- Extract frames from video
- Apply image AI to individual frames
- Reassemble frames into video
- Frame interpolation (slow motion generation)

**Upscaling**:
- Video super-resolution
- Temporal consistency in upscaling
- Quality preservation across frames

**Stabilization**:
- AI-powered video stabilization
- Motion compensation
- Camera shake reduction

**Object Removal**:
- Temporal object tracking
- Object removal with background reconstruction
- Consistent fill across frames

**Temporal Effects**:
- Style transfer across video clips
- Color grading with temporal coherence
- Dynamic effects driven by AI

**Additional Features**:
- Scene detection and segmentation
- Auto-focus adjustments
- HDR generation

### 2.3 Non-Destructive Editing

**Edit Pipeline**:
- Stack-based operation system
- Each operation is reversible
- Original media always preserved
- Edit history with full undo/redo

**Metadata Tracking**:
- Operation parameters stored
- Processing timestamps
- AI model versions used
- Quality metrics

### 2.4 Batch Processing

**Features**:
- Process multiple files with same operations
- Intelligent parameter propagation
- Progress tracking and cancellation
- Error handling per file

### 2.5 Intelligent Presets

**AI-Driven Presets**:
- Auto-optimize based on content analysis
- Style presets learned from professional edits
- One-click enhancement
- Adaptive parameter tuning

**Custom Presets**:
- Save user-defined operation chains
- Shareable preset configurations
- Import/export presets

---

## 3. Architecture & API Integration

### 3.1 System Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                        Frontend Layer                       │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │   Editor UI  │  │ Media Browser│  │  Settings    │      │
│  │   (React)    │  │   (React)    │  │   Panel      │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                     API Layer (Next.js)                     │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │  Media APIs  │  │  Project APIs│  │  Export APIs │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                  Processing Engine Layer                    │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │ Image Engine │  │ Video Engine │  │  Batch       │      │
│  └──────────────┘  └──────────────┘  │  Processor   │      │
│                                      └──────────────┘      │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                  AI Orchestration Layer                     │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │ Model Manager│  │  Inference   │  │  Resource    │      │
│  │              │  │  Engine      │  │  Manager     │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                   Storage & Data Layer                       │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │  Prisma DB   │  │  Local File  │  │  Cache       │      │
│  │  (Metadata)  │  │  Storage     │  │  Layer       │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
└─────────────────────────────────────────────────────────────┘
```

### 3.2 Layer Breakdown

#### 3.2.1 Frontend Layer (UI)

**Tech Stack**:
- Next.js 16 App Router (React 19)
- TypeScript 5
- Tailwind CSS 4
- shadcn/ui components
- Framer Motion for animations
- Zustand for state management
- TanStack Query for data fetching

**Key Components**:
- `EditorWorkspace`: Main canvas/editor area
- `MediaBrowser`: File browser and gallery view
- `ToolsPanel`: Tool selection and parameter controls
- `Timeline`: Video editing timeline
- `OperationStack`: Non-destructive edit history visualization
- `ExportDialog`: Export settings and format selection

#### 3.2.2 API Layer (Next.js Routes)

**API Endpoints**:

**Media Management**:
- `POST /api/media/upload` - Upload media files
- `GET /api/media/:id` - Get media metadata
- `DELETE /api/media/:id` - Delete media
- `GET /api/media/list` - List all media

**Image Operations**:
- `POST /api/image/enhance` - AI image enhancement
- `POST /api/image/upscale` - Image upscaling
- `POST /api/image/remove-background` - Background removal
- `POST /api/image/inpaint` - Object inpainting
- `POST /api/image/style-transfer` - Apply style

**Video Operations**:
- `POST /api/video/enhance` - AI video enhancement
- `POST /api/video/upscale` - Video upscaling
- `POST /api/video/stabilize` - Video stabilization
- `POST /api/video/remove-object` - Object removal across frames
- `POST /api/video/extract-frames` - Extract frames
- `POST /api/video/assemble-frames` - Reassemble frames

**Project Management**:
- `POST /api/projects` - Create new project
- `GET /api/projects/:id` - Get project details
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project
- `GET /api/projects` - List projects

**Export**:
- `POST /api/export/image` - Export processed image
- `POST /api/export/video` - Export processed video
- `GET /api/export/status/:taskId` - Check export progress

#### 3.2.3 Processing Engine Layer

**Image Processing**:
- Sharp for basic image operations (resize, crop, rotate)
- Custom AI operations via z-ai-web-dev-sdk
- Frame buffer management for video processing

**Video Processing**:
- FFmpeg integration (via fluent-ffmpeg or similar)
- Frame extraction and reassembly
- Codec management and optimization

**Batch Processing**:
- Queue-based system
- Worker pool for parallel processing
- Progress tracking and cancellation

#### 3.2.4 AI Orchestration Layer

**Model Management**:
- Model version tracking
- Local model caching
- Model download and update management

**Inference Engine**:
- Integration with z-ai-web-dev-sdk
- GPU/CPU acceleration detection
- Resource allocation and management

**Resource Manager**:
- Memory management for large operations
- GPU memory optimization
- Batch size optimization

#### 3.2.5 Storage & Data Layer

**Prisma Database (SQLite)**:
- `Project` - User projects
- `MediaFile` - Uploaded media files
- `MediaOperation` - Operations applied to media
- `ExportTask` - Background export tasks
- `Preset` - User-defined presets
- `UserPreference` - User settings

**Local File Storage**:
- `uploads/` - Original uploaded files
- `processed/` - Processed media files
- `cache/` - Temporary processing cache
- `exports/` - Exported files

**Cache Layer**:
- In-memory cache for frequently accessed metadata
- Processing result caching
- Model inference result caching

### 3.3 Technology Stack & Assumptions

#### Core Framework
- **Next.js 16 with App Router** - Non-negotiable, provides React framework
- **TypeScript 5** - Type safety throughout

#### Frontend
- **Tailwind CSS 4** - Styling
- **shadcn/ui** - Pre-built components
- **Framer Motion** - Animations
- **Zustand** - Client state
- **TanStack Query** - Server state

#### Backend Processing
- **Sharp** - Image processing library
- **Prisma** - Database ORM (SQLite)
- **z-ai-web-dev-sdk** - AI model inference

#### Video Processing (Assumptions)
- **Option A**: Use `@ffmpeg-installer/ffmpeg` + `fluent-ffmpeg` for video operations
- **Option B**: Use WebCodecs API for browser-based processing (limited but more portable)
- **Decision**: Start with Option A, evaluate Option B for specific operations

#### AI Models (Assumptions)
- **Image Generation**: Use z-ai-web-dev-sdk's image-generation skill
- **Video Generation**: Use z-ai-web-dev-sdk's video-generation skill
- **Image Understanding**: Use z-ai-web-dev-sdk's VLM skill
- **Local Models**: Future enhancement - integrate models like Stable Diffusion via ONNX or similar

**Explicit Assumptions**:
1. z-ai-web-dev-sdk provides necessary AI capabilities via cloud APIs (with local caching)
2. For true local-only AI, additional model integration would be required (future work)
3. Video processing may require FFmpeg binary installation
4. GPU acceleration is detected automatically but fallback to CPU is supported
5. Memory constraints may limit simultaneous processing of large files

### 3.4 Key Design Patterns

#### 3.4.1 Non-Destructive Editing Pattern

```typescript
interface MediaOperation {
  id: string;
  type: 'enhance' | 'upscale' | 'remove-background' | 'inpaint' | 'style-transfer';
  parameters: Record<string, any>;
  timestamp: Date;
  modelVersion: string;
}

interface MediaFile {
  id: string;
  originalPath: string;
  operations: MediaOperation[];
  currentPreview: string;
}
```

Each operation is stored and can be re-applied, reordered, or removed.

#### 3.4.2 Batch Processing Pattern

```typescript
interface BatchJob {
  id: string;
  mediaIds: string[];
  operations: MediaOperation[];
  status: 'pending' | 'running' | 'completed' | 'failed' | 'cancelled';
  progress: number;
  results: Map<string, string>; // mediaId -> resultPath
}
```

Queue-based processing with progress tracking.

#### 3.4.3 Cache-First Pattern

All processed results are cached. When re-applying operations, check cache first.

---

## 4. Z.ai ↔ GitHub Synchronization Rules

### 4.1 Repository Structure

```
ai-media-editor/
├── src/
│   ├── app/                    # Next.js app router
│   │   ├── page.tsx           # Main editor page
│   │   ├── api/               # API routes
│   │   │   ├── media/         # Media management APIs
│   │   │   ├── image/         # Image processing APIs
│   │   │   ├── video/         # Video processing APIs
│   │   │   ├── projects/      # Project management APIs
│   │   │   └── export/        # Export APIs
│   │   └── layout.tsx
│   ├── components/
│   │   ├── editor/            # Editor components
│   │   │   ├── EditorWorkspace.tsx
│   │   │   ├── MediaBrowser.tsx
│   │   │   ├── ToolsPanel.tsx
│   │   │   ├── Timeline.tsx
│   │   │   └── OperationStack.tsx
│   │   └── ui/                # shadcn/ui components (existing)
│   ├── lib/
│   │   ├── engine/            # Processing engines
│   │   │   ├── image.ts       # Image processing engine
│   │   │   ├── video.ts       # Video processing engine
│   │   │   └── batch.ts       # Batch processor
│   │   ├── ai/                # AI orchestration
│   │   │   ├── model-manager.ts
│   │   │   ├── inference.ts
│   │   │   └── resource-manager.ts
│   │   ├── db.ts              # Prisma client
│   │   └── utils.ts
│   └── store/                 # Zustand stores
│       ├── media-store.ts
│       ├── project-store.ts
│       └── editor-store.ts
├── prisma/
│   └── schema.prisma          # Database schema
├── docs/
│   ├── ARCHITECTURE.md        # This file
│   ├── API.md                 # API documentation
│   └── DEVELOPMENT.md         # Development guide
├── .github/
│   └── workflows/             # GitHub Actions
│       ├── ci.yml             # Continuous integration
│       └── release.yml        # Release workflow
└── README.md
```

### 4.2 Versioning Strategy

#### Code Versioning (Semantic Versioning)
- Major: Breaking changes (API changes, schema changes)
- Minor: New features (backward compatible)
- Patch: Bug fixes, documentation

#### Database Schema Versioning
- All schema changes via Prisma migrations
- Migration files committed to repository
- Migration history tracked in `prisma/migrations/`

#### Presets & Configuration Versioning
- Presets stored as JSON with version field
- Breaking changes in preset schema increment major version
- Migration scripts for backward compatibility when needed

### 4.3 Z.ai Development Workflow

#### Development in Z.ai
1. Create/Edit code in Z.ai editor
2. Test in Preview Panel (localhost:3000)
3. Use Z.ai skills for AI operations (image-generation, video-generation, VLM)
4. Automatic or manual commits to worklog

#### Synchronization to GitHub
1. After feature completion, export changes to git
2. Review changes in Z.ai
3. Commit with descriptive message following conventional commits:
   ```
   feat(image): add background removal API
   fix(video): fix frame extraction timing
   docs: update API documentation
   ```
4. Push to GitHub

#### Pull Request Process
1. Create feature branch in GitHub
2. Push Z.ai changes to branch
3. Open pull request
4. CI/CD runs tests and linting
5. Code review
6. Merge to main

### 4.4 Collaborative Development Guidelines

#### Git Workflow
- **main**: Production-ready code
- **develop**: Integration branch for features
- **feature/***: Feature branches
- **bugfix/***: Bug fix branches

#### Branch Protection
- Require PR reviews for main and develop
- Require CI to pass before merging
- Require status checks

#### Commit Conventions
Use Conventional Commits:
- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation
- `style:` Code style (formatting)
- `refactor:` Code refactoring
- `test:` Tests
- `chore:` Maintenance

#### Testing Strategy
- Unit tests for utility functions
- Integration tests for API routes
- E2E tests for critical user flows (optional, future)

#### Code Review Checklist
- [ ] Code follows TypeScript best practices
- [ ] No TypeScript errors
- [ ] ESLint passes
- [ ] Tests pass (if implemented)
- [ ] Documentation updated (API docs, inline comments)
- [ ] No console.log or debug code
- [ ] Performance implications considered
- [ ] Accessibility checked (keyboard nav, ARIA)

### 4.5 Rollback Strategy

#### Code Rollback
- Use git revert for safe rollback
- Git revert creates new commit undoing changes
- Preserve history

#### Database Rollback
- Prisma migrations can be rolled back: `bunx prisma migrate resolve --rolled-back [name]`
- Create rollback migration when needed
- Test rollback in development first

#### Emergency Rollback Process
1. Identify last stable commit
2. Revert to that commit
3. If database migration involved, run rollback
4. Deploy stable version

---

## 5. Constraints & Implementation Strategy

### 5.1 Technical Constraints

#### Performance Constraints
- **Local Processing**: Maximize local processing, minimize network calls
- **Memory Management**: Efficient handling of large video files (use streaming)
- **Caching**: Aggressive caching to avoid re-processing
- **Progressive Rendering**: Show preview while processing

#### Browser Constraints
- **File Size**: Support files up to 500MB (configurable)
- **Video Duration**: Support videos up to 10 minutes (configurable)
- **Browser Compatibility**: Chrome, Firefox, Safari, Edge (modern browsers only)

#### Platform Constraints
- **Operating System**: macOS, Linux, Windows (via Bun runtime)
- **Hardware**: Minimum 8GB RAM, recommended 16GB+ for video processing
- **GPU**: Optional but recommended for AI operations

### 5.2 Privacy & Security

#### Data Privacy
- All media files stored locally
- No automatic cloud upload
- User controls cloud API usage (optional)
- Clear opt-in for any cloud features

#### Security
- Input validation on all uploads
- File type validation (MIME + magic bytes)
- Path traversal protection
- Resource limiting (prevent DoS)

### 5.3 Implementation Priorities

#### Phase 1: Core Functionality (MVP)
- [x] Architecture design
- [ ] Database schema
- [ ] Basic UI layout
- [ ] File upload/management
- [ ] Image enhancement (AI)
- [ ] Image upscaling (AI)

#### Phase 2: Advanced Features
- [ ] Background removal
- [ ] Object inpainting
- [ ] Video enhancement
- [ ] Video upscaling
- [ ] Batch processing

#### Phase 3: Power Features
- [ ] Video stabilization
- [ ] Style transfer
- [ ] Advanced presets
- [ ] Export customization
- [ ] Project management

#### Phase 4: Optimization
- [ ] Performance profiling
- [ ] Memory optimization
- [ ] Caching improvements
- [ ] GPU acceleration optimization

### 5.4 Known Limitations

1. **Local AI Models**: Current implementation uses z-ai-web-dev-sdk (cloud) for AI. True local-only AI requires additional model integration.

2. **Video Processing**: FFmpeg installation may be required. WebCodecs API alternative explored for browser-only processing.

3. **Large Files**: Memory-constrained environments may struggle with large videos. Streaming processing recommended.

4. **Cross-Platform Compatibility**: Testing needed across different OS and browsers.

5. **Real-Time Processing**: Real-time AI processing on video is resource-intensive. May not be possible on all hardware.

### 5.5 Future Enhancements

1. **Local AI Integration**: Integrate ONNX Runtime or similar for local model execution
2. **GPU Compute**: Use WebGPU for browser-based compute
3. **Plugin System**: Allow custom operation plugins
4. **Collaboration**: Real-time collaboration features
5. **Cloud Sync**: Optional cloud backup and sync
6. **Mobile App**: React Native mobile application

---

## 6. API Design Principles

### 6.1 RESTful API Design
- Use HTTP methods appropriately (GET, POST, PUT, DELETE)
- Resource-based URLs
- Consistent response formats
- Proper HTTP status codes

### 6.2 Error Handling
- Structured error responses
- Error codes for common issues
- Detailed error messages for developers

### 6.3 Rate Limiting
- Protect against abuse
- Queue-based processing for large operations
- Progress tracking for long-running operations

### 6.4 API Response Format

```typescript
interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: any;
  };
  meta?: {
    timestamp: string;
    requestId: string;
  };
}
```

---

## 7. Testing Strategy

### 7.1 Unit Tests
- Test utility functions
- Test AI model input/output validation
- Test configuration parsing

### 7.2 Integration Tests
- Test API endpoints
- Test database operations
- Test file upload/download

### 7.3 E2E Tests (Future)
- Test user workflows
- Test critical paths
- Test error recovery

---

## Conclusion

This architecture provides a solid foundation for a local-first AI-powered Image and Video Editing tool. The modular design allows for incremental development, clear separation of concerns, and future extensibility.

Key advantages:
- **Privacy-Preserving**: Local-first approach keeps user data on-device
- **Extensible**: Modular architecture supports new features
- **Performant**: Caching and optimized processing
- **Maintainable**: Clear structure and documentation
- **Collaborative**: GitHub integration supports team development

---

*Document Version: 1.0.0*
*Last Updated: 2025-01-15*
