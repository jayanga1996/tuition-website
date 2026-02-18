import { PrismaClient } from '@prisma/client'
import { hashPassword } from '../lib/auth'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting database seed...')

  // Create admin user
  const hashedPassword = await hashPassword('admin123')
  
  const admin = await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      email: 'admin@example.com',
      password: hashedPassword,
      name: 'Admin User',
      role: 'admin',
    },
  })
  console.log('✅ Created admin user:', admin.email)

  // Create sample banners
  const banner1 = await prisma.banner.create({
    data: {
      title: 'Welcome to Our Tuition Center',
      description: 'Quality education for all grades',
      imageUrl: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1200',
      link: '/notes',
      order: 1,
      active: true,
    },
  })
  
  const banner2 = await prisma.banner.create({
    data: {
      title: 'New Video Lectures Available',
      description: 'Check out our latest educational content',
      imageUrl: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1200',
      link: '/videos',
      order: 2,
      active: true,
    },
  })
  console.log('✅ Created', 2, 'banners')

  // Create sample timetable entries
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']
  const subjects = ['Mathematics', 'Science', 'English', 'History']
  const grades = ['Grade 9', 'Grade 10', 'Grade 11']
  
  let timetableCount = 0
  for (const day of days.slice(0, 3)) {
    for (let i = 0; i < 2; i++) {
      await prisma.timetable.create({
        data: {
          day,
          time: i === 0 ? '14:00 - 15:30' : '16:00 - 17:30',
          subject: subjects[i % subjects.length],
          grade: grades[i % grades.length],
          venue: `Room ${i + 1}`,
        },
      })
      timetableCount++
    }
  }
  console.log('✅ Created', timetableCount, 'timetable entries')

  // Create sample notes
  const note1 = await prisma.note.create({
    data: {
      title: 'Introduction to Algebra',
      description: 'Basic algebra concepts and formulas',
      subject: 'Mathematics',
      grade: 'Grade 9',
      topic: 'Algebra',
      fileUrl: 'https://example.com/algebra.pdf',
      fileName: 'algebra-basics.pdf',
      fileSize: 1024000,
      views: 0,
    },
  })

  const note2 = await prisma.note.create({
    data: {
      title: 'Cell Biology Notes',
      description: 'Comprehensive notes on cell structure and function',
      subject: 'Science',
      grade: 'Grade 10',
      topic: 'Biology',
      fileUrl: 'https://example.com/biology.pdf',
      fileName: 'cell-biology.pdf',
      fileSize: 2048000,
      views: 0,
    },
  })
  console.log('✅ Created', 2, 'notes')

  // Create sample videos
  const video1 = await prisma.video.create({
    data: {
      title: 'Quadratic Equations Explained',
      description: 'Learn how to solve quadratic equations step by step',
      subject: 'Mathematics',
      grade: 'Grade 10',
      topic: 'Algebra',
      videoUrl: 'https://example.com/quadratic.mp4',
      thumbnailUrl: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400',
      duration: '15:30',
      views: 0,
    },
  })

  const video2 = await prisma.video.create({
    data: {
      title: 'Newton\'s Laws of Motion',
      description: 'Understanding the three laws of motion',
      subject: 'Science',
      grade: 'Grade 11',
      topic: 'Physics',
      videoUrl: 'https://example.com/newton.mp4',
      thumbnailUrl: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?w=400',
      duration: '20:15',
      views: 0,
    },
  })
  console.log('✅ Created', 2, 'videos')

  console.log('\n🎉 Database seeded successfully!')
  console.log('\n📝 You can now login with:')
  console.log('   Email: admin@example.com')
  console.log('   Password: admin123')
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
