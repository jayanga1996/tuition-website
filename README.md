# Tuition Management Website

A complete, production-ready full-stack tuition management platform built with Next.js 14+, designed for teachers and tutors to manage their classes, content, and engage with students.

## 🌟 Features

### For Students (Public Pages)
- **🏠 Homepage**: Dynamic banner carousel with announcements and quick navigation
- **📅 Class Timetable**: Weekly schedule view showing classes by day and time
- **📚 Study Notes**: Browse and download PDF materials organized by subject and grade
- **🎥 Video Lectures**: Watch educational videos with an integrated player
- **🔍 Search & Filter**: Find content easily by subject, grade, or topic
- **📱 Responsive Design**: Optimized for mobile, tablet, and desktop devices

### For Admins (Protected Dashboard)
- **🔐 Secure Login**: Password-protected admin access with NextAuth
- **📊 Dashboard**: View statistics and analytics at a glance
- **🎯 Banner Management**: Upload and organize homepage carousel banners
- **📅 Timetable Management**: Add, edit, and remove class schedules
- **📝 Notes Management**: Upload PDFs with metadata and organization
- **🎬 Video Management**: Upload videos with thumbnails and descriptions
- **☁️ Cloud Storage**: Files stored securely on Uploadthing
- **📈 Analytics**: Track views and downloads for all content

## 🛠️ Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js v5
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui + Radix UI
- **Animations**: Framer Motion
- **File Upload**: Uploadthing
- **Forms**: React Hook Form + Zod validation
- **Icons**: Lucide React
- **Notifications**: Sonner (toast)

## 📁 Project Structure

```
tuition-website/
├── app/
│   ├── (public)/
│   │   ├── page.tsx                 # Homepage with banners
│   │   ├── timetable/page.tsx       # View class schedule
│   │   ├── notes/
│   │   │   ├── page.tsx             # Browse notes
│   │   │   └── [id]/page.tsx        # View/download note
│   │   └── videos/
│   │       ├── page.tsx             # Browse videos
│   │       └── [id]/page.tsx        # Watch video
│   ├── admin/
│   │   ├── layout.tsx               # Protected admin layout
│   │   ├── dashboard/page.tsx       # Admin dashboard
│   │   ├── timetable/page.tsx       # Manage timetable
│   │   ├── banners/page.tsx         # Manage banners
│   │   ├── notes/page.tsx           # Manage notes
│   │   └── videos/page.tsx          # Manage videos
│   ├── api/
│   │   ├── auth/[...nextauth]/      # NextAuth configuration
│   │   ├── uploadthing/             # File upload API
│   │   ├── timetable/               # Timetable CRUD
│   │   ├── banners/                 # Banner CRUD
│   │   ├── notes/                   # Notes CRUD
│   │   └── videos/                  # Videos CRUD
│   ├── login/page.tsx               # Admin login
│   ├── layout.tsx                   # Root layout
│   └── globals.css                  # Global styles
├── components/
│   ├── ui/                          # shadcn/ui components
│   ├── BannerCarousel.tsx           # Auto-sliding carousel
│   ├── TimetableGrid.tsx            # Weekly schedule view
│   ├── NoteCard.tsx                 # Note display card
│   ├── VideoCard.tsx                # Video display card
│   ├── FileUpload.tsx               # Drag-and-drop uploader
│   └── AdminNav.tsx                 # Admin navigation
├── lib/
│   ├── db.ts                        # Prisma client
│   ├── auth.ts                      # Auth utilities
│   └── utils.ts                     # Helper functions
├── prisma/
│   └── schema.prisma                # Database schema
├── .env.example                     # Environment variables template
└── README.md                        # This file
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- PostgreSQL database (or use a cloud provider like Neon, Supabase)
- Uploadthing account for file storage

### 1. Clone the Repository

```bash
git clone https://github.com/jayanga1996/tuition-website.git
cd tuition-website
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Environment Variables

Copy `.env.example` to `.env` and fill in your values:

```bash
cp .env.example .env
```

Update the following variables in `.env`:

```env
# Database - Get from your PostgreSQL provider
DATABASE_URL="postgresql://user:password@localhost:5432/tuition_db"

# NextAuth - Generate a secret: openssl rand -base64 32
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-generated-secret-key"

# Uploadthing - Sign up at https://uploadthing.com
UPLOADTHING_SECRET="sk_live_xxxxx"
UPLOADTHING_APP_ID="your_app_id"
```

### 4. Set Up the Database

Run Prisma migrations to create database tables:

```bash
npx prisma migrate dev --name init
npx prisma generate
```

### 5. Create an Admin User

Create a seed script or use Prisma Studio to add your first admin user:

```bash
npx prisma studio
```

Then manually add a user with:
- Email: `admin@example.com`
- Password: Hash of your password (use bcrypt)
- Name: `Admin`
- Role: `admin`

Or create a seed script at `prisma/seed.ts`:

```typescript
import { PrismaClient } from '@prisma/client'
import { hashPassword } from '../lib/auth'

const prisma = new PrismaClient()

async function main() {
  const hashedPassword = await hashPassword('admin123')
  
  await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      email: 'admin@example.com',
      password: hashedPassword,
      name: 'Admin User',
      role: 'admin',
    },
  })
  
  console.log('Seed completed!')
}

main()
  .catch((e) => console.error(e))
  .finally(() => prisma.$disconnect())
```

Run it with:
```bash
npx tsx prisma/seed.ts
```

### 6. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your application.

### 7. Access the Admin Panel

Navigate to [http://localhost:3000/login](http://localhost:3000/login) and log in with your admin credentials.

## 📝 Database Models

### User
- Stores admin user credentials
- Password is hashed with bcrypt
- Role-based access control

### Banner
- Homepage carousel content
- Supports images, titles, descriptions, and links
- Order and active/inactive states

### Timetable
- Class schedule entries
- Organized by day and time
- Includes subject, grade, and venue

### Note
- Study material PDFs
- Organized by subject, grade, and topic
- Tracks view counts
- File stored on Uploadthing

### Video
- Educational video content
- Includes thumbnail and duration
- Organized by subject, grade, and topic
- Tracks view counts
- Files stored on Uploadthing

## 🎨 Features in Detail

### Authentication
- Secure login with NextAuth.js
- Password hashing with bcrypt
- JWT-based sessions
- Protected admin routes
- Automatic redirection

### File Management
- Uploadthing integration for cloud storage
- Support for images (up to 4MB)
- PDF uploads (up to 16MB)
- Video uploads (up to 512MB)
- Drag-and-drop interface
- Upload progress indicators

### Animations
- Framer Motion throughout the app
- Smooth page transitions
- Card hover effects
- Fade-in animations on scroll
- Loading states with spinners

### Responsive Design
- Mobile-first approach
- Breakpoints for tablet and desktop
- Touch-friendly interface
- Collapsible navigation
- Optimized layouts

## 🚢 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Deploy to Other Platforms

The app is compatible with any Node.js hosting platform:
- Netlify
- Railway
- Render
- DigitalOcean App Platform

Make sure to:
1. Set all environment variables
2. Run `npx prisma generate` in build command
3. Use `npm run build && npm run start` for production

## 📊 Environment Setup

### Development
```bash
npm run dev          # Start dev server
npx prisma studio    # Open Prisma Studio
npx prisma migrate dev  # Create migrations
```

### Production
```bash
npm run build        # Build for production
npm run start        # Start production server
```

## 🔒 Security

- Passwords hashed with bcrypt (12 rounds)
- SQL injection protection via Prisma
- XSS protection via React
- CSRF protection via NextAuth
- Environment variables for sensitive data
- Admin-only API routes
- Session-based authentication

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For issues and questions:
- Open an issue on GitHub
- Check the documentation
- Review the code comments

## 🎓 Credits

Built with modern web technologies:
- [Next.js](https://nextjs.org/)
- [Prisma](https://www.prisma.io/)
- [NextAuth.js](https://next-auth.js.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [Uploadthing](https://uploadthing.com/)

---

Made with ❤️ for educators and students
