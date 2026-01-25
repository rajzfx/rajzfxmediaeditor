# 🎨 AI Media Editor

A powerful, local-first AI-powered image and video editing tool built with Next.js 16, designed for privacy and performance.

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Next.js](https://img.shields.io/badge/Next.js-16.1-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)

## ✨ Features

### 🖼️ Image Editing
- **AI Enhancement**: Auto-enhance image quality with intelligent adjustments
- **AI Upscaling**: Increase resolution up to 4x while preserving details
- **Background Removal**: Smart background removal and replacement
- **Object Inpainting**: Remove or replace unwanted objects
- **Style Transfer**: Apply artistic styles to your images
- **Color Adjustments**: Professional color correction and grading

### 🎬 Video Editing
- **AI Enhancement**: Enhance video quality automatically
- **AI Upscaling**: Increase video resolution intelligently
- **Stabilization**: Reduce camera shake for smooth footage
- **Frame Extraction**: Extract individual frames from videos
- **Color Grading**: Professional color grading tools
- **Effects**: Add visual effects and temporal adjustments

### 🔧 Core Features
- **Local-First Processing**: All files processed locally for maximum privacy
- **Non-Destructive Editing**: Full undo/redo history with operation stack
- **Batch Processing**: Apply operations to multiple files at once
- **Smart Presets**: AI-driven parameter optimization
- **Export Flexibility**: Multiple formats and quality settings
- **Project Management**: Organize media into projects

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ or **Bun** 1.0+
- **Database**: SQLite (included, no setup required)
- **OS**: macOS, Linux, or Windows

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/rajzfxmediaeditor.git
   cd rajzfxmediaeditor
   ```

2. **Install dependencies**
   ```bash
   bun install
   # or with npm
   npm install
   ```

3. **Set up the database**
   ```bash
   bun run db:push
   ```

4. **Start the development server**
   ```bash
   bun run dev
   # or with npm
   npm run dev
   ```

5. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
rajzfxmediaeditor/
├── docs/
│   └── ARCHITECTURE.md     # Detailed architecture documentation
├── prisma/
│   └── schema.prisma        # Database schema
├── src/
│   ├── app/                 # Next.js app router
│   │   ├── api/            # API routes
│   │   ├── page.tsx        # Main editor page
│   │   └── layout.tsx      # Root layout
│   ├── components/          # React components
│   │   ├── editor/         # Editor-specific components
│   │   └── ui/            # shadcn/ui components
│   ├── hooks/              # Custom React hooks
│   ├── lib/               # Utility functions
│   └── store/             # State management
├── public/                # Static files
│   ├── uploads/           # Uploaded media files
│   └── processed/        # Processed media files
└── worklog.md            # Development work log
```

## 🏗️ Architecture

The application follows a **5-layer architecture**:

1. **Frontend Layer**: React 19 with Next.js 16 App Router
2. **API Layer**: Next.js API routes for server-side operations
3. **Processing Engine**: Image/video processing with Sharp and FFmpeg
4. **AI Orchestration**: z-ai-web-dev-sdk integration for AI capabilities
5. **Storage Layer**: Prisma ORM with SQLite database + local file storage

For detailed architecture information, see [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## 🛠️ Technology Stack

### Core Framework
- **Next.js 16** with App Router
- **React 19**
- **TypeScript 5**

### Frontend
- **Tailwind CSS 4** for styling
- **shadcn/ui** for UI components
- **Framer Motion** for animations
- **Zustand** for state management
- **TanStack Query** for server state

### Backend
- **Prisma ORM** with SQLite
- **Sharp** for image processing
- **z-ai-web-dev-sdk** for AI operations

### Development
- **ESLint** for code quality
- **TypeScript** strict mode
- **Bun** for fast package management

## 📖 Usage

### Uploading Media

1. Click the **"Upload Media"** button in the left sidebar
2. Select an image or video file
3. Supported formats:
   - **Images**: JPEG, PNG, WebP, GIF, BMP, TIFF
   - **Videos**: MP4, WebM, QuickTime, AVI

### Editing Media

1. Select media from the **Media Browser**
2. Choose an AI tool from the **Tools Panel** (right sidebar)
3. Apply the operation and view results in the **Editor Workspace**
4. All operations are tracked in the **Operation History**

### Exporting

1. Click the **"Export"** button in the right sidebar
2. Choose your preferred format and quality settings
3. The processed file is saved to the exports directory

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'feat: Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Commit Convention

We follow [Conventional Commits](https://www.conventionalcommits.org/):

- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation changes
- `style:` Code style changes
- `refactor:` Code refactoring
- `test:` Test changes
- `chore:` Maintenance tasks

## 📜 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - The React framework
- [shadcn/ui](https://ui.shadcn.com/) - UI component library
- [Prisma](https://www.prisma.io/) - Database ORM
- [Sharp](https://sharp.pixelplumbing.com/) - Image processing
- [z-ai-web-dev-sdk](https://z.ai/) - AI capabilities

## 📧 Contact

- **Project Name**: AI Media Editor
- **Author**: Rajz FX
- **Repository**: https://github.com/yourusername/rajzfxmediaeditor

## 🗺️ Roadmap

- [ ] Phase 1: Core AI image editing (enhance, upscale, background removal)
- [ ] Phase 2: AI video processing capabilities
- [ ] Phase 3: Advanced features (batch processing, presets)
- [ ] Phase 4: Performance optimization and local AI model integration

---

**Made with ❤️ by Rajz FX**
