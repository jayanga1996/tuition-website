"use client"

import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { motion, AnimatePresence } from "framer-motion"
import { Plus, Edit, Trash2, Loader2, Video as VideoIcon, Eye, Play } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import FileUpload from "@/components/FileUpload"

const videoSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().optional(),
  subject: z.string().min(1, "Subject is required"),
  grade: z.string().min(1, "Grade is required"),
  topic: z.string().optional(),
  videoUrl: z.string().min(1, "Video is required"),
  thumbnailUrl: z.string().optional(),
  duration: z.number().int().min(0).optional(),
})

type VideoFormData = z.infer<typeof videoSchema>

interface Video {
  id: string
  title: string
  description?: string
  subject: string
  grade: string
  topic?: string
  videoUrl: string
  thumbnailUrl?: string
  duration?: number
  views: number
  createdAt: string
  updatedAt: string
}

export default function VideosAdmin() {
  const [videos, setVideos] = useState<Video[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [editingVideo, setEditingVideo] = useState<Video | null>(null)
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null)
  const [uploadedVideo, setUploadedVideo] = useState<string>("")
  const [uploadedThumbnail, setUploadedThumbnail] = useState<string>("")

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<VideoFormData>({
    resolver: zodResolver(videoSchema),
  })

  useEffect(() => {
    fetchVideos()
  }, [])

  const fetchVideos = async () => {
    try {
      const response = await fetch("/api/videos")
      const data = await response.json()
      setVideos(data)
    } catch (error) {
      console.error("Error fetching videos:", error)
      toast.error("Failed to fetch videos")
    } finally {
      setIsLoading(false)
    }
  }

  const handleVideoUpload = async (files: File[]) => {
    try {
      const formData = new FormData()
      formData.append("file", files[0])

      const response = await fetch("/api/uploadthing", {
        method: "POST",
        body: formData,
      })

      if (!response.ok) throw new Error("Upload failed")

      const data = await response.json()
      setUploadedVideo(data.url)
      setValue("videoUrl", data.url)
      toast.success("Video uploaded successfully")
    } catch (error) {
      console.error("Error uploading video:", error)
      toast.error("Failed to upload video")
      throw error
    }
  }

  const handleThumbnailUpload = async (files: File[]) => {
    try {
      const formData = new FormData()
      formData.append("file", files[0])

      const response = await fetch("/api/uploadthing", {
        method: "POST",
        body: formData,
      })

      if (!response.ok) throw new Error("Upload failed")

      const data = await response.json()
      setUploadedThumbnail(data.url)
      setValue("thumbnailUrl", data.url)
      toast.success("Thumbnail uploaded successfully")
    } catch (error) {
      console.error("Error uploading thumbnail:", error)
      toast.error("Failed to upload thumbnail")
      throw error
    }
  }

  const onSubmit = async (data: VideoFormData) => {
    setIsSubmitting(true)
    try {
      const url = editingVideo ? `/api/videos/${editingVideo.id}` : "/api/videos"
      const method = editingVideo ? "PUT" : "POST"

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })

      if (!response.ok) throw new Error("Failed to save video")

      toast.success(
        editingVideo ? "Video updated successfully" : "Video created successfully"
      )
      setIsDialogOpen(false)
      reset()
      setEditingVideo(null)
      setUploadedVideo("")
      setUploadedThumbnail("")
      fetchVideos()
    } catch (error) {
      console.error("Error saving video:", error)
      toast.error("Failed to save video")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleEdit = (video: Video) => {
    setEditingVideo(video)
    setValue("title", video.title)
    setValue("description", video.description || "")
    setValue("subject", video.subject)
    setValue("grade", video.grade)
    setValue("topic", video.topic || "")
    setValue("videoUrl", video.videoUrl)
    setValue("thumbnailUrl", video.thumbnailUrl || "")
    setValue("duration", video.duration)
    setUploadedVideo(video.videoUrl)
    setUploadedThumbnail(video.thumbnailUrl || "")
    setIsDialogOpen(true)
  }

  const handleDelete = async (id: string) => {
    try {
      const response = await fetch(`/api/videos/${id}`, {
        method: "DELETE",
      })

      if (!response.ok) throw new Error("Failed to delete video")

      toast.success("Video deleted successfully")
      setDeleteConfirm(null)
      fetchVideos()
    } catch (error) {
      console.error("Error deleting video:", error)
      toast.error("Failed to delete video")
    }
  }

  const handleDialogClose = () => {
    setIsDialogOpen(false)
    setEditingVideo(null)
    setUploadedVideo("")
    setUploadedThumbnail("")
    reset()
  }

  const formatDuration = (seconds?: number) => {
    if (!seconds) return "N/A"
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Videos Management</h1>
          <p className="text-muted-foreground">Manage educational videos</p>
        </div>
        <Button onClick={() => setIsDialogOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Upload Video
        </Button>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      ) : videos.length === 0 ? (
        <div className="text-center py-12 bg-card rounded-lg border">
          <VideoIcon className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
          <h3 className="text-lg font-semibold mb-2">No videos yet</h3>
          <p className="text-muted-foreground mb-4">
            Upload your first video to get started
          </p>
          <Button onClick={() => setIsDialogOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Upload Video
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {videos.map((video, index) => (
              <motion.div
                key={video.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-lg border overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="relative aspect-video bg-muted">
                  {video.thumbnailUrl ? (
                    <img
                      src={video.thumbnailUrl}
                      alt={video.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <VideoIcon className="h-16 w-16 text-muted-foreground" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                    <Play className="h-12 w-12 text-white" />
                  </div>
                  {video.duration && (
                    <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded">
                      {formatDuration(video.duration)}
                    </div>
                  )}
                </div>
                <div className="p-4 space-y-3">
                  <div>
                    <h3 className="font-semibold mb-1 line-clamp-1">{video.title}</h3>
                    {video.description && (
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {video.description}
                      </p>
                    )}
                  </div>
                  <div className="space-y-1 text-sm text-muted-foreground">
                    <div className="flex items-center justify-between">
                      <span>Subject:</span>
                      <span className="font-medium">{video.subject}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Grade:</span>
                      <span className="font-medium">{video.grade}</span>
                    </div>
                    {video.topic && (
                      <div className="flex items-center justify-between">
                        <span>Topic:</span>
                        <span className="font-medium">{video.topic}</span>
                      </div>
                    )}
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1">
                        <Eye className="h-3 w-3" />
                        Views:
                      </span>
                      <span className="font-medium">{video.views}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 pt-2 border-t">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="flex-1"
                      onClick={() => window.open(video.videoUrl, "_blank")}
                    >
                      <Play className="h-4 w-4 mr-1" />
                      Watch
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleEdit(video)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setDeleteConfirm(video.id)}
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Add/Edit Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={handleDialogClose}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingVideo ? "Edit Video" : "Upload Video"}
            </DialogTitle>
            <DialogDescription>
              {editingVideo
                ? "Update the video details"
                : "Upload a new educational video"}
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input id="title" {...register("title")} />
              {errors.title && (
                <p className="text-sm text-red-500">{errors.title.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description (Optional)</Label>
              <Textarea id="description" {...register("description")} />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="subject">Subject</Label>
                <Input id="subject" {...register("subject")} />
                {errors.subject && (
                  <p className="text-sm text-red-500">{errors.subject.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="grade">Grade</Label>
                <Input id="grade" {...register("grade")} />
                {errors.grade && (
                  <p className="text-sm text-red-500">{errors.grade.message}</p>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="topic">Topic (Optional)</Label>
              <Input id="topic" {...register("topic")} />
            </div>

            <div className="space-y-2">
              <Label>Video File</Label>
              <FileUpload
                onUpload={handleVideoUpload}
                accept="video/*"
                maxSize={100 * 1024 * 1024}
                maxFiles={1}
              />
              {uploadedVideo && (
                <div className="flex items-center gap-2 p-3 bg-muted rounded-lg">
                  <VideoIcon className="h-5 w-5 text-primary" />
                  <p className="text-sm font-medium flex-1">Video uploaded</p>
                </div>
              )}
              <Input type="hidden" {...register("videoUrl")} />
              {errors.videoUrl && (
                <p className="text-sm text-red-500">{errors.videoUrl.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label>Thumbnail (Optional)</Label>
              <FileUpload
                onUpload={handleThumbnailUpload}
                accept="image/*"
                maxSize={5 * 1024 * 1024}
                maxFiles={1}
              />
              {uploadedThumbnail && (
                <div className="relative aspect-video rounded-lg overflow-hidden border">
                  <img
                    src={uploadedThumbnail}
                    alt="Thumbnail"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <Input type="hidden" {...register("thumbnailUrl")} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="duration">Duration (seconds, optional)</Label>
              <Input
                id="duration"
                type="number"
                {...register("duration", { valueAsNumber: true })}
              />
            </div>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={handleDialogClose}
                disabled={isSubmitting}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Saving...
                  </>
                ) : editingVideo ? (
                  "Update"
                ) : (
                  "Create"
                )}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={!!deleteConfirm} onOpenChange={() => setDeleteConfirm(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm Deletion</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this video? This action cannot be
              undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteConfirm(null)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={() => deleteConfirm && handleDelete(deleteConfirm)}
            >
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
