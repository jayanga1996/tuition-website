"use client"

import { useState, useEffect, useRef } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { useParams } from "next/navigation"
import { ChevronLeft, Video, Eye, Loader2, AlertCircle, Calendar, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { formatDate } from "@/lib/utils"

interface VideoType {
  id: string
  title: string
  subject: string
  grade: string
  videoUrl: string
  thumbnailUrl?: string | null
  duration?: string | null
  description?: string | null
  topic?: string | null
  views: number
  createdAt: string
  updatedAt: string
}

export default function VideoDetailPage() {
  const params = useParams()
  const id = params.id as string
  const [video, setVideo] = useState<VideoType | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const fetchVideo = async () => {
      try {
        const response = await fetch(`/api/videos/${id}`)
        if (!response.ok) throw new Error("Failed to fetch video")
        const data = await response.json()
        setVideo(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load video")
      } finally {
        setLoading(false)
      }
    }

    if (id) {
      fetchVideo()
    }
  }, [id])

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto mb-4" />
          <p className="text-muted-foreground">Loading video...</p>
        </div>
      </div>
    )
  }

  if (error || !video) {
    return (
      <div className="min-h-screen bg-background">
        <nav className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <div className="container mx-auto px-4 py-4">
            <Link href="/" className="flex items-center space-x-2">
              <Video className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold">Tuition Center</span>
            </Link>
          </div>
        </nav>
        <div className="container mx-auto px-4 py-20">
          <div className="text-center">
            <AlertCircle className="h-12 w-12 text-destructive mx-auto mb-4" />
            <p className="text-lg font-medium mb-2">Video Not Found</p>
            <p className="text-muted-foreground mb-4">
              {error || "The video you're looking for doesn't exist"}
            </p>
            <Link href="/videos">
              <Button>
                <ChevronLeft className="h-4 w-4 mr-2" />
                Back to Videos
              </Button>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation Header */}
      <nav className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <Video className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold">Tuition Center</span>
            </Link>
            <div className="flex items-center gap-4">
              <Link href="/" className="text-sm font-medium hover:text-primary transition-colors">
                Home
              </Link>
              <Link href="/videos" className="text-sm font-medium hover:text-primary transition-colors">
                Videos
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Breadcrumbs */}
      <div className="container mx-auto px-4 py-4">
        <nav className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-primary transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/videos" className="hover:text-primary transition-colors">
            Videos
          </Link>
          <span>/</span>
          <span className="text-foreground font-medium line-clamp-1">{video.title}</span>
        </nav>
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Link href="/videos">
            <Button variant="ghost" size="sm" className="mb-6">
              <ChevronLeft className="h-4 w-4 mr-2" />
              Back to Videos
            </Button>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content Area */}
            <div className="lg:col-span-2 space-y-6">
              {/* Video Player */}
              <Card className="overflow-hidden">
                <CardContent className="p-0">
                  <div className="relative aspect-video bg-black">
                    <video
                      ref={videoRef}
                      className="w-full h-full"
                      controls
                      controlsList="nodownload"
                      poster={video.thumbnailUrl ?? undefined}
                    >
                      <source src={video.videoUrl} type="video/mp4" />
                      <source src={video.videoUrl} type="video/webm" />
                      <source src={video.videoUrl} type="video/ogg" />
                      Your browser does not support the video tag.
                    </video>
                  </div>
                </CardContent>
              </Card>

              {/* Video Info */}
              <Card>
                <CardHeader>
                  <div className="space-y-4">
                    <div>
                      <CardTitle className="text-3xl mb-3">{video.title}</CardTitle>
                      <div className="flex flex-wrap gap-2">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-primary/10 text-primary">
                          {video.subject}
                        </span>
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-secondary">
                          Grade {video.grade}
                        </span>
                        {video.topic && (
                          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-muted">
                            {video.topic}
                          </span>
                        )}
                        {video.duration && (
                          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-muted">
                            <Clock className="h-3 w-3 mr-1" />
                            {video.duration}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-6 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Eye className="h-4 w-4" />
                        <span>{video.views} views</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        <span>{formatDate(video.createdAt)}</span>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                {video.description && (
                  <CardContent className="border-t">
                    <h3 className="font-semibold mb-2">Description</h3>
                    <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">
                      {video.description}
                    </p>
                  </CardContent>
                )}
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Stats Card */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Video Statistics</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Eye className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="text-sm font-medium">Total Views</p>
                      <p className="text-2xl font-bold">{video.views}</p>
                    </div>
                  </div>
                  {video.duration && (
                    <div className="flex items-start gap-3">
                      <Clock className="h-5 w-5 text-muted-foreground mt-0.5" />
                      <div>
                        <p className="text-sm font-medium">Duration</p>
                        <p className="text-lg font-semibold">{video.duration}</p>
                      </div>
                    </div>
                  )}
                  <div className="flex items-start gap-3">
                    <Calendar className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="text-sm font-medium">Uploaded</p>
                      <p className="text-sm text-muted-foreground">
                        {formatDate(video.createdAt)}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Details Card */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Subject</p>
                    <p className="font-medium">{video.subject}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Grade Level</p>
                    <p className="font-medium">Grade {video.grade}</p>
                  </div>
                  {video.topic && (
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Topic</p>
                      <p className="font-medium">{video.topic}</p>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Learning Tips Card */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Learning Tips</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Take notes while watching</li>
                    <li>• Pause and rewind as needed</li>
                    <li>• Practice the concepts after watching</li>
                    <li>• Review related study materials</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="border-t bg-muted/50">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center text-sm text-muted-foreground">
            <p>© 2024 Tuition Center. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
