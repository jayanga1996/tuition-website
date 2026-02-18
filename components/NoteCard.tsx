"use client"

import { motion } from "framer-motion"
import { Download, FileText, Eye } from "lucide-react"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface Note {
  id: string
  title: string
  subject: string
  grade: string
  fileUrl: string
  fileName?: string
  fileSize?: string
  createdAt: Date
  description?: string
  topic?: string
  views?: number
}

interface NoteCardProps {
  note: Note
  onDownload?: (note: Note) => void
  onPreview?: (note: Note) => void
  className?: string
}

export default function NoteCard({ 
  note, 
  onDownload, 
  onPreview,
  className 
}: NoteCardProps) {
  const handleDownload = () => {
    if (onDownload) {
      onDownload(note)
    } else {
      window.open(note.fileUrl, '_blank')
    }
  }

  const handlePreview = () => {
    if (onPreview) {
      onPreview(note)
    } else {
      window.open(note.fileUrl, '_blank')
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
    >
      <Card className={cn("h-full hover:shadow-lg transition-shadow", className)}>
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1">
              <CardTitle className="text-lg line-clamp-2">{note.title}</CardTitle>
            </div>
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10">
              <FileText className="h-5 w-5 text-primary" />
            </div>
          </div>
        </CardHeader>

        <CardContent className="pb-3">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm">
              <span className="font-medium text-muted-foreground">Subject:</span>
              <span className="text-foreground">{note.subject}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <span className="font-medium text-muted-foreground">Grade:</span>
              <span className="text-foreground">{note.grade}</span>
            </div>
            {note.fileSize && (
              <div className="flex items-center gap-2 text-sm">
                <span className="font-medium text-muted-foreground">Size:</span>
                <span className="text-foreground">{note.fileSize}</span>
              </div>
            )}
            {note.description && (
              <p className="text-sm text-muted-foreground line-clamp-2 mt-2">
                {note.description}
              </p>
            )}
          </div>
        </CardContent>

        <CardFooter className="flex gap-2 pt-3 border-t">
          <Button
            variant="outline"
            size="sm"
            onClick={handlePreview}
            className="flex-1"
            aria-label={`Preview ${note.title}`}
          >
            <Eye className="h-4 w-4 mr-2" />
            Preview
          </Button>
          <Button
            variant="default"
            size="sm"
            onClick={handleDownload}
            className="flex-1"
            aria-label={`Download ${note.title}`}
          >
            <Download className="h-4 w-4 mr-2" />
            Download
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  )
}
