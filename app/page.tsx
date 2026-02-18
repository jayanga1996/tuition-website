"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { BookOpen, Calendar, Video, ChevronRight, Loader2 } from "lucide-react"
import BannerCarousel from "@/components/BannerCarousel"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface Banner {
  id: string
  imageUrl: string
  title: string
  description?: string
  order: number
}

export default function Home() {
  const [banners, setBanners] = useState<Banner[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchBanners = async () => {
      try {
        const response = await fetch("/api/banners")
        if (!response.ok) throw new Error("Failed to fetch banners")
        const data = await response.json()
        setBanners(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load banners")
      } finally {
        setLoading(false)
      }
    }

    fetchBanners()
  }, [])

  const quickLinks = [
    {
      title: "Timetable",
      description: "View class schedules and timings",
      icon: Calendar,
      href: "/timetable",
      color: "from-blue-500 to-cyan-500"
    },
    {
      title: "Notes",
      description: "Browse and download study materials",
      icon: BookOpen,
      href: "/notes",
      color: "from-purple-500 to-pink-500"
    },
    {
      title: "Videos",
      description: "Watch educational video lessons",
      icon: Video,
      href: "/videos",
      color: "from-orange-500 to-red-500"
    }
  ]

  return (
    <main className="min-h-screen bg-background">
      {/* Navigation Header */}
      <nav className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <motion.div
                initial={{ rotate: 0 }}
                animate={{ rotate: 360 }}
                transition={{ duration: 1, ease: "easeInOut" }}
              >
                <BookOpen className="h-8 w-8 text-primary" />
              </motion.div>
              <span className="text-2xl font-bold">Tuition Center</span>
            </Link>
            <div className="hidden md:flex items-center gap-6">
              <Link href="/timetable" className="text-sm font-medium hover:text-primary transition-colors">
                Timetable
              </Link>
              <Link href="/notes" className="text-sm font-medium hover:text-primary transition-colors">
                Notes
              </Link>
              <Link href="/videos" className="text-sm font-medium hover:text-primary transition-colors">
                Videos
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section with Banner Carousel */}
      <section className="container mx-auto px-4 py-8">
        {loading ? (
          <div className="w-full h-[400px] md:h-[500px] lg:h-[600px] bg-muted rounded-lg flex items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          </div>
        ) : error ? (
          <div className="w-full h-[400px] bg-muted rounded-lg flex items-center justify-center">
            <p className="text-muted-foreground">{error}</p>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <BannerCarousel banners={banners} />
          </motion.div>
        )}
      </section>

      {/* Welcome Section */}
      <section className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-center max-w-3xl mx-auto"
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Welcome to Our Tuition Center
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8">
            Access all your learning materials, class schedules, and video lessons in one place. 
            Start your journey to academic excellence today.
          </p>
        </motion.div>
      </section>

      {/* Quick Links Section */}
      <section className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <h2 className="text-3xl font-bold text-center mb-12">Quick Access</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {quickLinks.map((link, index) => (
              <motion.div
                key={link.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                whileHover={{ y: -8 }}
              >
                <Link href={link.href}>
                  <Card className="h-full hover:shadow-xl transition-all cursor-pointer border-2 hover:border-primary">
                    <CardHeader>
                      <div className={`w-16 h-16 rounded-lg bg-gradient-to-br ${link.color} flex items-center justify-center mb-4`}>
                        <link.icon className="h-8 w-8 text-white" />
                      </div>
                      <CardTitle className="text-2xl">{link.title}</CardTitle>
                      <CardDescription className="text-base">
                        {link.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Button variant="ghost" className="w-full justify-between group">
                        Explore
                        <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-12 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-xl p-8 md:p-12"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <h3 className="text-4xl font-bold text-primary mb-2">1000+</h3>
              <p className="text-muted-foreground">Study Materials</p>
            </div>
            <div>
              <h3 className="text-4xl font-bold text-primary mb-2">500+</h3>
              <p className="text-muted-foreground">Video Lessons</p>
            </div>
            <div>
              <h3 className="text-4xl font-bold text-primary mb-2">24/7</h3>
              <p className="text-muted-foreground">Access Anytime</p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-muted/50">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center text-sm text-muted-foreground">
            <p>© 2024 Tuition Center. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  )
}
