"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { useParams } from "next/navigation"
import { ChevronLeft, BookOpen, Download, Eye, Loader2, AlertCircle, FileText, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { formatDate } from "@/lib/utils"

interface Note {
  id: string
  title: string
  subject: string
  grade: string
  fileUrl: string
  fileName: string
  fileSize: string
  description?: string | null
  topic?: string | null
  views: number
  createdAt: string
  updatedAt: string
}

export default function NoteDetailPage() {
  const params = useParams()
  const id = params.id as string
  const [note, setNote] = useState<Note | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchNote = async () => {
      try {
        const response = await fetch(`/api/notes/${id}`)
        if (!response.ok) throw new Error("Failed to fetch note")
        const data = await response.json()
        setNote(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load note")
      } finally {
        setLoading(false)
      }
    }

    if (id) {
      fetchNote()
    }
  }, [id])

  const handleDownload = () => {
    if (note) {
      window.open(note.fileUrl, '_blank')
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto mb-4" />
          <p className="text-muted-foreground">Loading note...</p>
        </div>
      </div>
    )
  }

  if (error || !note) {
    return (
      <div className="min-h-screen bg-background">
        <nav className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <div className="container mx-auto px-4 py-4">
            <Link href="/" className="flex items-center space-x-2">
              <BookOpen className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold">Tuition Center</span>
            </Link>
          </div>
        </nav>
        <div className="container mx-auto px-4 py-20">
          <div className="text-center">
            <AlertCircle className="h-12 w-12 text-destructive mx-auto mb-4" />
            <p className="text-lg font-medium mb-2">Note Not Found</p>
            <p className="text-muted-foreground mb-4">
              {error || "The note you're looking for doesn't exist"}
            </p>
            <Link href="/notes">
              <Button>
                <ChevronLeft className="h-4 w-4 mr-2" />
                Back to Notes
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
              <BookOpen className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold">Tuition Center</span>
            </Link>
            <div className="flex items-center gap-4">
              <Link href="/" className="text-sm font-medium hover:text-primary transition-colors">
                Home
              </Link>
              <Link href="/notes" className="text-sm font-medium hover:text-primary transition-colors">
                Notes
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
          <Link href="/notes" className="hover:text-primary transition-colors">
            Notes
          </Link>
          <span>/</span>
          <span className="text-foreground font-medium line-clamp-1">{note.title}</span>
        </nav>
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Link href="/notes">
            <Button variant="ghost" size="sm" className="mb-6">
              <ChevronLeft className="h-4 w-4 mr-2" />
              Back to Notes
            </Button>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content Area */}
            <div className="lg:col-span-2 space-y-6">
              {/* Note Header */}
              <Card>
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 flex-shrink-0">
                      <FileText className="h-8 w-8 text-primary" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-3xl mb-2">{note.title}</CardTitle>
                      <div className="flex flex-wrap gap-2">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-primary/10 text-primary">
                          {note.subject}
                        </span>
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-secondary">
                          Grade {note.grade}
                        </span>
                        {note.topic && (
                          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-muted">
                            {note.topic}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </CardHeader>
                {note.description && (
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">
                      {note.description}
                    </p>
                  </CardContent>
                )}
              </Card>

              {/* PDF Viewer */}
              <Card>
                <CardHeader>
                  <CardTitle>Document Preview</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="aspect-[3/4] bg-muted rounded-lg overflow-hidden">
                    {note.fileUrl.toLowerCase().endsWith('.pdf') ? (
                      <iframe
                        src={`${note.fileUrl}#toolbar=0`}
                        className="w-full h-full border-0"
                        title={note.title}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <div className="text-center">
                          <FileText className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                          <p className="text-muted-foreground">
                            Preview not available for this file type
                          </p>
                          <Button
                            onClick={handleDownload}
                            className="mt-4"
                          >
                            <Download className="h-4 w-4 mr-2" />
                            Download to View
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Download Card */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Download</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button
                    onClick={handleDownload}
                    className="w-full"
                    size="lg"
                  >
                    <Download className="h-5 w-5 mr-2" />
                    Download Note
                  </Button>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">File Name:</span>
                      <span className="font-medium text-right break-all">{note.fileName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">File Size:</span>
                      <span className="font-medium">{note.fileSize}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Format:</span>
                      <span className="font-medium uppercase">
                        {note.fileName.split('.').pop()}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Info Card */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Eye className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="text-sm font-medium">Views</p>
                      <p className="text-2xl font-bold">{note.views}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Calendar className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="text-sm font-medium">Uploaded</p>
                      <p className="text-sm text-muted-foreground">
                        {formatDate(note.createdAt)}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Subject Info */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Subject</p>
                    <p className="font-medium">{note.subject}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Grade Level</p>
                    <p className="font-medium">Grade {note.grade}</p>
                  </div>
                  {note.topic && (
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Topic</p>
                      <p className="font-medium">{note.topic}</p>
                    </div>
                  )}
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
