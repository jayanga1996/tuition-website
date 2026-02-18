"use client"

import { motion } from "framer-motion"
import { Play, Clock } from "lucide-react"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface Video {
  id: string
  title: string
  subject: string
  grade: string
  videoUrl: string
  thumbnailUrl?: string
  duration?: string
  createdAt: Date
  description?: string
  topic?: string
  views?: number
}

interface VideoCardProps {
  video: Video
  onPlay?: (video: Video) => void
  className?: string
}

export default function VideoCard({ 
  video, 
  onPlay,
  className 
}: VideoCardProps) {
  const handlePlay = () => {
    if (onPlay) {
      onPlay(video)
    } else {
      window.open(video.videoUrl, '_blank')
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
    >
      <Card className={cn("h-full hover:shadow-lg transition-shadow overflow-hidden", className)}>
        <div className="relative aspect-video bg-muted group cursor-pointer" onClick={handlePlay}>
          {video.thumbnailUrl ? (
            <img 
              src={video.thumbnailUrl} 
              alt={video.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/20 to-primary/5">
              <Play className="h-16 w-16 text-primary/40" />
            </div>
          )}
          
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
            <motion.div
              initial={{ scale: 1 }}
              whileHover={{ scale: 1.1 }}
              className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <Play className="h-8 w-8 text-primary ml-1" />
            </motion.div>
          </div>

          {video.duration && (
            <div className="absolute bottom-2 right-2 bg-black/75 text-white text-xs px-2 py-1 rounded flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {video.duration}
            </div>
          )}
        </div>

        <CardHeader className="pb-3">
          <CardTitle className="text-lg line-clamp-2">{video.title}</CardTitle>
        </CardHeader>

        <CardContent className="pb-3">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm">
              <span className="font-medium text-muted-foreground">Subject:</span>
              <span className="text-foreground">{video.subject}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <span className="font-medium text-muted-foreground">Grade:</span>
              <span className="text-foreground">{video.grade}</span>
            </div>
            {video.description && (
              <p className="text-sm text-muted-foreground line-clamp-2 mt-2">
                {video.description}
              </p>
            )}
          </div>
        </CardContent>

        <CardFooter className="pt-3 border-t">
          <Button
            variant="default"
            size="sm"
            onClick={handlePlay}
            className="w-full"
            aria-label={`Play ${video.title}`}
          >
            <Play className="h-4 w-4 mr-2" />
            Watch Video
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  )
}
