# AI Media Editor - FAQ (Frequently Asked Questions)

Comprehensive FAQ for end users and developers.

---

## Table of Contents

1. [General Questions](#general-questions)
2. [Upload & Media Management](#upload--media-management)
3. [AI Tools & Features](#ai-tools--features)
4. [Technical & Development](#technical--development)
5. [Troubleshooting](#troubleshooting)
6. [Security & Privacy](#security--privacy)
7. [Performance & Optimization](#performance--optimization)

---

## General Questions

### What is AI Media Editor?

**Answer:** AI Media Editor is a local-first, privacy-preserving tool for editing images and videos using artificial intelligence. It runs on your computer and processes files locally without uploading them to cloud servers (unless you choose to).

**Key Features:**
- Upload and organize media files
- Apply AI-powered enhancements
- Non-destructive editing
- Export in multiple formats
- Works completely offline

---

### Is my data private and secure?

**Answer:** Yes! AI Media Editor is designed with privacy as a priority:

1. **Local Processing:** All media files are processed on your local machine
2. **No Automatic Cloud Uploads:** Files are never sent to cloud without your permission
3. **Local Database:** Metadata stored in SQLite database on your computer
4. **Optional Cloud Features:** AI features use z-ai-web-dev-sdk with your explicit consent
5. **Open Source:** Code is available for review on GitHub

---

### What are the system requirements?

**Answer:** Minimum and recommended requirements:

**Minimum:**
- Operating System: Windows, macOS, or Linux
- RAM: 8 GB
- Storage: 5 GB free space
- Browser: Chrome, Firefox, Safari, Edge (modern versions)

**Recommended:**
- RAM: 16 GB or more
- Storage: 20 GB free space
- GPU: Optional but recommended for AI features
- Browser: Latest Chrome, Firefox, Safari, or Edge

---

### Does it work offline?

**Answer:** Yes and no!

The application is designed to be fully functional offline:

✅ **Always Works Offline:**
- Upload, view, and browse media
- Basic image adjustments
- Export files
- Organize projects

⚠️ **Requires Internet for AI Features:**
- AI enhancement
- AI upscaling
- Style transfer
- Object inpainting
- All features powered by z-ai-web-dev-sdk

---

### Is this free to use?

**Answer:** Yes! AI Media Editor is:

- ✅ **Free to use:** No subscription required
- ✅ **Open source:** Code available on GitHub (MIT License)
- ✅ **No restrictions:** Commercial use allowed
- ⚠️ **Note:** AI features may require z-ai-web-dev-sdk account

---

### Can I use this for commercial projects?

**Answer:** Absolutely! The MIT License allows:

- Commercial use
- Modification
- Distribution
- Private use
- Sublicensing

**Requirement:** Just include the original license and copyright notice in distributions.

---

## Upload & Media Management

### What file formats are supported?

**Answer:**

**Image Formats:**
- JPEG (.jpg, .jpeg) - Most common, photos
- PNG (.png) - Lossless, transparency, graphics
- WebP (.webp) - Modern, good compression
- GIF (.gif) - Animated images
- BMP (.bmp) - Uncompressed
- TIFF (.tiff) - Professional, layered

**Video Formats:**
- MP4 (.mp4) - Widely compatible
- WebM (.webm) - Open source
- QuickTime (.mov) - Apple devices
- AVI (.avi) - Legacy support

---

### What is the maximum file size I can upload?

**Answer:** Maximum file size is 500 MB per file.

**Recommendations:**
- **For smooth performance:** Upload files under 100 MB
- **For testing:** Small files (1-5 MB) work great
- **Large files:** Will work but may be slower
- **Multiple files:** Can upload many files one at a time

---

### Where are my uploaded files stored?

**Answer:** Files are stored locally on your computer:

**Storage Location:**
```
[Project Directory]/
├── public/uploads/images/    # Original images
├── public/uploads/videos/    # Original videos
├── public/processed/         # Processed media
└── public/processed/previews/ # Thumbnails
```

**Database Location:**
```
[Project Directory]/db/custom.db
```

All data remains on your machine and is not synced to any cloud service.

---

### Why do my uploads fail?

**Answer:** Common reasons for upload failures:

1. **File too large:** File exceeds 500 MB limit
   - Solution: Compress or split the file

2. **Unsupported format:** File type not recognized
   - Solution: Convert to supported format first

3. **Corrupted file:** File is damaged
   - Solution: Try opening file in another app first

4. **Network timeout:** Slow or unstable connection
   - Solution: Check internet connection

5. **Disk full:** Not enough storage space
   - Solution: Free up disk space

6. **Permission error:** No write access
   - Solution: Run with admin/sudo (if applicable)

---

### Can I delete uploaded media?

**Answer:** Yes! To delete media:

1. Find the media in the browser (left sidebar)
2. Right-click on the media card (future feature)
3. Or use delete API endpoint
4. Both file and database record are removed

**Note:** Deletion is permanent. Keep backups if important.

---

### Can I organize media into folders or projects?

**Answer:** Currently, media is organized by:

1. **Tabs:** Images vs Videos (left sidebar)
2. **Projects:** Database projects (feature in development)

**Future Features:**
- Custom folders/collections
- Tags and labels
- Search and filter
- Drag-and-drop organization

---

## AI Tools & Features

### What AI features are available?

**Answer:** Currently, AI tools show as "Coming Soon":

**Image AI Tools (Planned):**
- AI Enhance - Automatic quality improvement
- AI Upscale - Increase resolution (2x, 4x)
- Remove Background - Smart background removal
- Object Inpaint - Remove or replace objects
- Style Transfer - Apply artistic styles
- Adjustments - Color, contrast, exposure

**Video AI Tools (Planned):**
- AI Enhance - Video quality improvement
- AI Upscale - Resolution increase
- Stabilize - Reduce camera shake
- Extract Frames - Get individual frames
- Color Grade - Professional color grading
- Effects - Add visual effects

**Current Status:**
- ✅ Upload/View/Export works
- ✅ Media browser works
- ✅ Metadata extraction works
- ⏳ AI features under development

---

### Do I need an internet connection for AI features?

**Answer:** Yes, AI features require internet because they use z-ai-web-dev-sdk.

**Works Offline (No Internet):**
- Upload media
- View media
- Basic adjustments (future)
- Export files
- Organize media

**Requires Internet:**
- AI enhancement
- AI upscaling
- Style transfer
- Object removal/inpainting
- All AI-powered operations

---

### How does AI enhancement work?

**Answer:** When available, AI enhancement will:

1. **Analyze Image:** Understand image content and quality
2. **Adjust Parameters:** Optimize brightness, contrast, saturation
3. **Enhance Details:** Improve sharpness and clarity
4. **Non-Destructive:** Original file is preserved
5. **Undoable:** All operations can be undone

**Benefits:**
- Improve low-light photos
- Enhance blurry images
- Quick quality boost
- Professional-looking results

---

### Can I use AI tools on videos?

**Answer:** Yes! Video AI tools are planned and will include:

- **Frame-by-frame processing:** Apply AI to each frame
- **Temporal consistency:** Smooth changes across frames
- **Format preservation:** Maintain original video format
- **Quality settings:** Choose between speed and quality
- **Preview support:** See results before export

---

### How accurate are AI features?

**Answer:** AI accuracy depends on several factors:

**Factors Affecting Quality:**
- Image quality and resolution
- Content complexity
- Lighting conditions
- Subject clarity

**Expected Results:**
- **Enhancement:** Usually improves quality noticeably
- **Upscaling:** Good for 2x, acceptable for 4x
- **Background Removal:** Works best on clear subjects
- **Style Transfer:** Artistic interpretation, varies

**Best Practices:**
- Start with high-quality source
- Use appropriate tool for the task
- Adjust parameters for best results
- Process multiple versions to compare

---

### What is "non-destructive editing"?

**Answer:** Non-destructive editing means:

1. **Original Preserved:** Original file never modified
2. **Operation Stack:** All changes tracked as operations
3. **Reversible:** Any operation can be undone
4. **Reorderable:** Operations can be reordered
5. **Multiple Versions:** Create variations without losing original

**Example Workflow:**
```
Original → AI Enhance → AI Upscale → Remove Background → Export
  ↓            ↓           ↓              ↓
Undo/Redo works at any step
```

---

## Technical & Development

### How do I run the development server?

**Answer:** Start the development server with:

```bash
# Using Bun (recommended)
bun run dev

# Or using npm
npm run dev
```

The application will be available at http://localhost:3000

---

### How do I build for production?

**Answer:** Build the production bundle:

```bash
# Build the application
bun run build

# The build output is in .next/standalone/
```

To run production:
```bash
NODE_ENV=production bun .next/standalone/server.js
```

---

### What technology stack is used?

**Answer:** 

**Frontend:**
- Next.js 16 - React framework
- React 19 - UI library
- TypeScript 5 - Type safety
- Tailwind CSS 4 - Styling
- shadcn/ui - Component library
- Zustand - State management
- Framer Motion - Animations

**Backend:**
- Next.js API Routes - Server endpoints
- Prisma ORM - Database
- SQLite - Database engine
- Sharp - Image processing
- z-ai-web-dev-sdk - AI capabilities

**Development:**
- Bun - Package manager & runtime
- ESLint - Code quality
- TypeScript strict mode - Type checking

---

### How do I add a new API endpoint?

**Answer:** Create a new API route file:

```typescript
// src/app/api/my-feature/route.ts
import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    
    // Your logic here
    
    return NextResponse.json({ success: true, data: result })
  } catch (error) {
    return NextResponse.json({ 
      success: false, 
      error: error.message 
    }, { status: 500 })
  }
}
```

Access at: `/api/my-feature`

---

### How do I modify the database schema?

**Answer:** Edit the Prisma schema file:

1. **Open:** `prisma/schema.prisma`
2. **Add/Edit Models:**
   ```prisma
   model NewModel {
     id String @id @default(cuid())
     name String
     createdAt DateTime @default(now())
   }
   ```
3. **Push Changes:**
   ```bash
   bun run db:push
   ```
4. **Generate Client:**
   ```bash
   bun run db:generate
   ```

---

### What is the database structure?

**Answer:** The database uses Prisma with SQLite:

**Tables (Models):**
- User - User accounts
- UserPreference - User settings
- Project - Media organization
- MediaFile - Uploaded media
- MediaOperation - Edit operations
- ExportTask - Export jobs
- Preset - User/system presets
- BatchJob - Batch operations

**Relationships:**
- User → Projects (one-to-many)
- Project → MediaFiles (one-to-many)
- MediaFile → Operations (one-to-many)
- MediaFile → ExportTasks (one-to-many)

---

### How do I reset the database?

**Answer:** Reset the database:

```bash
# Delete and recreate database
bun run db:reset

# This will:
# 1. Delete all data
# 2. Re-run migrations
# 3. Start fresh
```

**Warning:** This permanently deletes all data! Use with caution.

---

### How do I add shadcn/ui components?

**Answer:** Add new shadcn/ui components:

```bash
# Install a component
bunx shadcn@latest add [component-name]

# Examples:
bunx shadcn@latest add alert
bunx shadcn@latest add dialog
bunx shadcn@latest add dropdown-menu
```

Components are added to `src/components/ui/`

---

### How do I debug issues?

**Answer:** Debugging tools available:

1. **Browser Console:**
   - Press F12 (or Cmd+Option+J on Mac)
   - Check for JavaScript errors
   - Review network requests in Network tab

2. **Server Logs:**
   - Check `dev.log` in project root
   - Look for errors and stack traces
   - Review Prisma query logs

3. **ESLint:**
   - Run `bun run lint`
   - Fix any linting errors
   - Use auto-fix when possible

4. **TypeScript Errors:**
   - Check IDE for red underlines
   - Review type errors
   - Ensure strict mode compliance

---

### How do I deploy to production?

**Answer:** Several deployment options:

**Vercel (Recommended):**
- Push code to GitHub
- Connect repository to Vercel
- Automatic deployment on push
- Free tier available

**Docker:**
```bash
# Build image
docker build -t ai-media-editor .

# Run container
docker run -p 3000:3000 ai-media-editor
```

**Traditional Hosting:**
1. Run `bun run build`
2. Upload `.next/standalone/` to server
3. Configure web server (nginx, apache, etc.)

---

## Troubleshooting

### Upload fails with error

**Problem:** "File too large" error

**Answer:** The file exceeds 500 MB limit

**Solutions:**
- Compress the file before uploading
- Split into smaller parts
- Use lower quality format
- Reduce resolution

**Tools to compress:**
- Online: TinyPNG, TinyJPG
- Software: ImageOptim, FileOptimizer

---

### Preview thumbnails not showing

**Problem:** Media has no preview thumbnail

**Answer:** Preview generation may have failed

**Solutions:**
1. Check dev logs for Sharp errors
2. Verify image format is supported
3. Ensure disk space is available
4. Refresh the page and re-upload

**Manual regeneration (future):**
- Delete and re-upload media
- Use "Regenerate Preview" button (planned)

---

### Application runs slowly

**Problem:** App is unresponsive or slow

**Answer:** Several possible causes:

**Solutions:**
1. **Large files:** Process smaller files
2. **Too many operations:** Reduce operation count
3. **Low memory:** Close other applications
4. **Browser memory:** Refresh the page
5. **Network:** Check connection speed

**Performance Tips:**
- Use Chrome or Firefox for best performance
- Update browser to latest version
- Disable browser extensions temporarily
- Clear browser cache

---

### Database errors in console

**Problem:** Prisma or database errors

**Answer:** Database connection or schema issues

**Solutions:**
1. **Reset database:** `bun run db:reset`
2. **Check schema:** Review `prisma/schema.prisma`
3. **Regenerate client:** `bun run db:generate`
4. **Check migrations:** Ensure migrations are applied

**Common Fixes:**
```bash
# Push schema to database
bun run db:push

# Regenerate Prisma Client
bun run db:generate
```

---

### API returns 500 errors

**Problem:** Server errors on API calls

**Answer:** Backend code has errors

**Solutions:**
1. Check dev.log for stack traces
2. Review API route code for errors
3. Ensure database is accessible
4. Check environment variables
5. Restart development server

**Debug Steps:**
```bash
# Check logs
tail -f dev.log

# Restart server
# Stop and start again
```

---

### Cannot select media

**Problem:** Clicking on media doesn't select it

**Answer:** JavaScript or state management issue

**Solutions:**
1. Refresh the page
2. Clear browser cache
3. Check browser console for errors
4. Try different browser
5. Disable browser extensions

---

## Security & Privacy

### Are my files safe?

**Answer:** Yes, files are kept local and secure:

1. **Local Storage:** Files stay on your computer
2. **No Cloud Upload:** Unless you explicitly choose
3. **No Data Collection:** No tracking or analytics
4. **Open Source:** Code is transparent and reviewable
5. **MIT License:** Permissive, no restrictions

---

### Can someone access my files?

**Answer:** Only if you share them or your computer is compromised:

**Access Scenarios:**
- ❌ Not through the application
- ❌ Not through a central server
- ⚠️ Only if you share files manually
- ⚠️ Only if someone has computer access

**Best Practices:**
- Use strong password on your computer
- Don't share files without consent
- Keep software updated
- Use antivirus software

---

### Is my data collected?

**Answer:** No, data collection policy:

**What's NOT Collected:**
- No usage analytics
- No crash reports
- No personal data sent to servers
- No tracking pixels or beacons

**What IS Stored Locally:**
- Uploaded media files
- Database with metadata
- User preferences
- Operation history

---

### Can I use this in a corporate environment?

**Answer:** Yes, it's designed for corporate use:

**Features for Business:**
- Local processing (data stays on-premise)
- No cloud dependencies
- Open source and auditable
- Commercial-friendly MIT License
- Can be self-hosted

**IT Considerations:**
- Review source code for security
- Self-host the application
- Configure network access
- Set up monitoring if needed

---

## Performance & Optimization

### How can I improve performance?

**Answer:** Tips for better performance:

**For Users:**
1. Use smaller files for testing
2. Close unused browser tabs
3. Clear browser cache regularly
4. Use modern browsers
5. Ensure adequate RAM

**For Developers:**
1. Optimize images before processing
2. Implement caching strategies
3. Use lazy loading for lists
4. Debounce expensive operations
5. Use code splitting

---

### Can I process multiple files at once?

**Answer:** Batch processing is planned:

**Current Workflow:**
- Upload files one at a time
- Select individually for editing
- Export individually

**Future Features:**
- Select multiple files
- Apply same operation to all
- Queue-based processing
- Progress tracking per file

---

### Why does processing take time?

**Answer:** Processing time depends on:

**Factors:**
1. File size - Larger files take longer
2. Resolution - Higher resolution = more processing
3. Operation type - Some are slower than others
4. System resources - CPU/RAM availability
5. Network speed - For AI features

**Estimated Times:**
- Upload 10MB: ~1-5 seconds
- Upload 100MB: ~10-30 seconds
- AI enhance: ~5-30 seconds
- AI upscale (2x): ~10-60 seconds

---

## Development FAQ

### How do I add a new page?

**Answer:** Create a new page in Next.js:

```typescript
// src/app/my-page/page.tsx
export default function MyPage() {
  return <div>My New Page</div>
}
```

Access at: `/my-page`

---

### How do I add environment variables?

**Answer:** Create `.env` file in project root:

```env
# .env
DATABASE_URL="file:./db/custom.db"
API_KEY="your-api-key"
```

**Don't commit `.env` to version control** (it's in .gitignore).

---

### How do I run tests?

**Answer:** Run linting (tests not yet implemented):

```bash
# Check code quality
bun run lint

# Fix auto-fixable issues
bunx eslint --fix .
```

**Testing Frameworks (for future):**
- Jest - Unit testing
- Playwright - E2E testing
- Vitest - Fast unit tests

---

### How do I contribute code?

**Answer:** Contribute via GitHub:

1. Fork the repository
2. Create feature branch: `git checkout -b feature/my-feature`
3. Make your changes
4. Commit with clear message: `git commit -m "feat: my feature"`
5. Push to fork: `git push origin feature/my-feature`
6. Open Pull Request on GitHub

**Commit Guidelines:**
- Use conventional commits
- Keep commits small and focused
- Reference issues if applicable
- Update CHANGELOG.md

---

## Getting Help

### Where can I get more help?

**Answer:** Multiple support channels:

1. **Documentation:**
   - README.md - Quick start
   - HELP.md - This comprehensive guide
   - ARCHITECTURE.md - Technical design
   - CHANGELOG.md - Version history

2. **GitHub:**
   - Issues: Report bugs
   - Discussions: Ask questions
   - Wiki: Community contributions

3. **Code:**
   - All code is open source
   - Well-documented with comments
   - TypeScript types for clarity

---

## Future Features

### What's coming next?

**Answer:** Roadmap items:

**Phase 1 (Current):**
- ✅ Upload and manage media
- ✅ View and browse media
- ✅ Export functionality
- ⏳ AI features (coming soon)

**Phase 2 (Planned):**
- AI image enhancement
- AI upscaling
- Background removal
- Object inpainting

**Phase 3 (Planned):**
- AI video enhancement
- Video stabilization
- Batch processing
- Advanced presets

**Phase 4 (Future):**
- Undo/redo system
- Multiple projects
- Export profiles
- Plugin system

---

## Quick Reference

**Keyboard Shortcuts (Planned):**
- Upload: `Ctrl/Cmd + U`
- Save: `Ctrl/Cmd + S`
- Export: `Ctrl/Cmd + E`
- Undo: `Ctrl/Cmd + Z`
- Delete: `Delete` key

**File Size Limits:**
- Max upload: 500 MB
- Recommended: < 100 MB
- Thumbnail: 400x400 px

**Supported Formats:**
- Images: JPEG, PNG, WebP, GIF, BMP, TIFF
- Videos: MP4, WebM, QuickTime, AVI

**API Endpoints:**
- Upload: `POST /api/media/upload`
- List: `GET /api/media/list`
- Delete: `DELETE /api/media/[id]`
- Get: `GET /api/media/[id]`

---

**Last Updated:** 2026-01-25

For more detailed technical information, see [ARCHITECTURE.md](ARCHITECTURE.md).
For version history, see [CHANGELOG.md](CHANGELOG.md).
