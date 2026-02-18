# Quick Start Guide

## Prerequisites
- Node.js 18 or higher
- PostgreSQL database
- Uploadthing account (https://uploadthing.com)

## Setup Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy the `.env.example` file to `.env`:
```bash
cp .env.example .env
```

Edit `.env` and add your credentials:
```env
DATABASE_URL="postgresql://user:password@host:5432/database"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="generate-with-openssl-rand-base64-32"
UPLOADTHING_SECRET="your-uploadthing-secret"
UPLOADTHING_APP_ID="your-uploadthing-app-id"
```

### 3. Setup Database
```bash
npx prisma migrate dev --name init
npx prisma generate
```

### 4. Seed Sample Data (Optional)
```bash
npm run db:seed
```

This creates:
- Admin user: `admin@example.com` / `admin123`
- 2 sample banners
- 6 timetable entries
- 2 sample notes
- 2 sample videos

### 5. Run Development Server
```bash
npm run dev
```

Visit http://localhost:3000

### 6. Login to Admin Panel
Navigate to http://localhost:3000/login

**Default credentials:**
- Email: `admin@example.com`
- Password: `admin123`

⚠️ **Important:** Change the admin password after first login!

## Features Overview

### Public Pages
- **/** - Homepage with banner carousel
- **/timetable** - View class schedule
- **/notes** - Browse study materials
- **/notes/[id]** - View/download specific note
- **/videos** - Browse video lectures
- **/videos/[id]** - Watch specific video

### Admin Pages
- **/login** - Admin login
- **/admin/dashboard** - Statistics and overview
- **/admin/timetable** - Manage class schedule
- **/admin/banners** - Manage homepage banners
- **/admin/notes** - Upload and manage PDFs
- **/admin/videos** - Upload and manage videos

## File Upload Limits

Configured in `app/api/uploadthing/core.ts`:
- **Images**: 4MB max
- **PDFs**: 16MB max
- **Videos**: 512MB max

You can adjust these limits as needed.

## Database Schema

### Tables
1. **User** - Admin users
2. **Banner** - Homepage carousel items
3. **Timetable** - Class schedule entries
4. **Note** - Study materials (PDFs)
5. **Video** - Video lectures

### View Tracking
Notes and videos automatically track view counts when accessed by students.

## Development Commands

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run db:seed      # Seed database with sample data
npx prisma studio    # Open Prisma Studio (database GUI)
npx prisma migrate dev  # Create a new migration
```

## Customization

### Colors & Theme
Edit `tailwind.config.ts` to customize colors, spacing, etc.

### Animations
Framer Motion animations can be adjusted in individual components.

### File Upload Settings
Modify `app/api/uploadthing/core.ts` to change upload limits and file types.

## Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Other Platforms
Compatible with any Node.js host:
- Railway
- Render
- Netlify
- DigitalOcean

**Build command:**
```bash
npm install && npx prisma generate && npm run build
```

**Start command:**
```bash
npm run start
```

## Troubleshooting

### Build Errors
- Ensure all environment variables are set
- Run `npx prisma generate` before building
- Check Node.js version (18+ required)

### Database Connection Issues
- Verify DATABASE_URL is correct
- Check database is running and accessible
- Ensure database exists

### File Upload Not Working
- Verify Uploadthing credentials are correct
- Check file size limits
- Ensure proper file types are allowed

### Authentication Issues
- Verify NEXTAUTH_SECRET is set
- Check NEXTAUTH_URL matches your domain
- Clear browser cookies and try again

## Support

For issues:
1. Check this guide
2. Review README.md
3. Check environment variables
4. Review error logs

## Security Notes

- Change default admin password immediately
- Keep environment variables secure
- Use strong NEXTAUTH_SECRET in production
- Enable HTTPS in production
- Regularly update dependencies

## Next Steps

After setup:
1. Login to admin panel
2. Change admin password
3. Upload custom banners
4. Add your class schedule
5. Upload study materials
6. Test student-facing pages
7. Customize branding and colors
8. Deploy to production

Enjoy your tuition management website! 🎓
