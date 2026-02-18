"use client"

import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { motion, AnimatePresence } from "framer-motion"
import { Plus, Edit, Trash2, Loader2, Image as ImageIcon, Eye, EyeOff, ArrowUp, ArrowDown } from "lucide-react"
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

const bannerSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().optional(),
  imageUrl: z.string().url("Invalid image URL"),
  link: z.string().url("Invalid link URL").optional().or(z.literal("")),
  order: z.number().int().min(0),
  active: z.boolean(),
})

type BannerFormData = z.infer<typeof bannerSchema>

interface Banner {
  id: string
  title: string
  description?: string
  imageUrl: string
  link?: string
  order: number
  active: boolean
  createdAt: string
  updatedAt: string
}

export default function BannersAdmin() {
  const [banners, setBanners] = useState<Banner[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [editingBanner, setEditingBanner] = useState<Banner | null>(null)
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null)
  const [uploadedImageUrl, setUploadedImageUrl] = useState<string>("")

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<BannerFormData>({
    resolver: zodResolver(bannerSchema),
    defaultValues: {
      order: 0,
      active: true,
    },
  })

  useEffect(() => {
    fetchBanners()
  }, [])

  const fetchBanners = async () => {
    try {
      const response = await fetch("/api/banners")
      const data = await response.json()
      setBanners(data.sort((a: Banner, b: Banner) => a.order - b.order))
    } catch (error) {
      console.error("Error fetching banners:", error)
      toast.error("Failed to fetch banners")
    } finally {
      setIsLoading(false)
    }
  }

  const handleImageUpload = async (files: File[]) => {
    try {
      const formData = new FormData()
      formData.append("file", files[0])

      const response = await fetch("/api/uploadthing", {
        method: "POST",
        body: formData,
      })

      if (!response.ok) throw new Error("Upload failed")

      const data = await response.json()
      setUploadedImageUrl(data.url)
      setValue("imageUrl", data.url)
      toast.success("Image uploaded successfully")
    } catch (error) {
      console.error("Error uploading image:", error)
      toast.error("Failed to upload image")
      throw error
    }
  }

  const onSubmit = async (data: BannerFormData) => {
    setIsSubmitting(true)
    try {
      const url = editingBanner ? `/api/banners/${editingBanner.id}` : "/api/banners"
      const method = editingBanner ? "PUT" : "POST"

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })

      if (!response.ok) throw new Error("Failed to save banner")

      toast.success(
        editingBanner ? "Banner updated successfully" : "Banner created successfully"
      )
      setIsDialogOpen(false)
      reset()
      setEditingBanner(null)
      setUploadedImageUrl("")
      fetchBanners()
    } catch (error) {
      console.error("Error saving banner:", error)
      toast.error("Failed to save banner")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleEdit = (banner: Banner) => {
    setEditingBanner(banner)
    setValue("title", banner.title)
    setValue("description", banner.description || "")
    setValue("imageUrl", banner.imageUrl)
    setValue("link", banner.link || "")
    setValue("order", banner.order)
    setValue("active", banner.active)
    setUploadedImageUrl(banner.imageUrl)
    setIsDialogOpen(true)
  }

  const handleDelete = async (id: string) => {
    try {
      const response = await fetch(`/api/banners/${id}`, {
        method: "DELETE",
      })

      if (!response.ok) throw new Error("Failed to delete banner")

      toast.success("Banner deleted successfully")
      setDeleteConfirm(null)
      fetchBanners()
    } catch (error) {
      console.error("Error deleting banner:", error)
      toast.error("Failed to delete banner")
    }
  }

  const handleToggleActive = async (banner: Banner) => {
    try {
      const response = await fetch(`/api/banners/${banner.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...banner, active: !banner.active }),
      })

      if (!response.ok) throw new Error("Failed to update banner")

      toast.success(`Banner ${!banner.active ? "activated" : "deactivated"}`)
      fetchBanners()
    } catch (error) {
      console.error("Error updating banner:", error)
      toast.error("Failed to update banner")
    }
  }

  const handleReorder = async (id: string, direction: "up" | "down") => {
    const index = banners.findIndex((b) => b.id === id)
    if (
      (direction === "up" && index === 0) ||
      (direction === "down" && index === banners.length - 1)
    ) {
      return
    }

    const newBanners = [...banners]
    const targetIndex = direction === "up" ? index - 1 : index + 1
    ;[newBanners[index], newBanners[targetIndex]] = [
      newBanners[targetIndex],
      newBanners[index],
    ]

    const updates = newBanners.map((banner, i) => ({
      ...banner,
      order: i,
    }))

    setBanners(updates)

    try {
      await Promise.all(
        updates.map((banner) =>
          fetch(`/api/banners/${banner.id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(banner),
          })
        )
      )
      toast.success("Banner order updated")
    } catch (error) {
      console.error("Error reordering banners:", error)
      toast.error("Failed to reorder banners")
      fetchBanners()
    }
  }

  const handleDialogClose = () => {
    setIsDialogOpen(false)
    setEditingBanner(null)
    setUploadedImageUrl("")
    reset()
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Banner Management</h1>
          <p className="text-muted-foreground">Manage homepage banners</p>
        </div>
        <Button onClick={() => setIsDialogOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Add Banner
        </Button>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      ) : banners.length === 0 ? (
        <div className="text-center py-12 bg-card rounded-lg border">
          <ImageIcon className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
          <h3 className="text-lg font-semibold mb-2">No banners yet</h3>
          <p className="text-muted-foreground mb-4">
            Create your first banner to get started
          </p>
          <Button onClick={() => setIsDialogOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Add Banner
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {banners.map((banner, index) => (
              <motion.div
                key={banner.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-lg border overflow-hidden"
              >
                <div className="relative aspect-video">
                  <img
                    src={banner.imageUrl}
                    alt={banner.title}
                    className="w-full h-full object-cover"
                  />
                  {!banner.active && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <span className="text-white font-semibold">Inactive</span>
                    </div>
                  )}
                </div>
                <div className="p-4 space-y-3">
                  <div>
                    <h3 className="font-semibold mb-1">{banner.title}</h3>
                    {banner.description && (
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {banner.description}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>Order: {banner.order}</span>
                    <span className={banner.active ? "text-green-500" : "text-red-500"}>
                      {banner.active ? "Active" : "Inactive"}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleReorder(banner.id, "up")}
                      disabled={index === 0}
                    >
                      <ArrowUp className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleReorder(banner.id, "down")}
                      disabled={index === banners.length - 1}
                    >
                      <ArrowDown className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleToggleActive(banner)}
                    >
                      {banner.active ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleEdit(banner)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setDeleteConfirm(banner.id)}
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
              {editingBanner ? "Edit Banner" : "Add Banner"}
            </DialogTitle>
            <DialogDescription>
              {editingBanner
                ? "Update the banner details"
                : "Create a new banner for the homepage"}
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

            <div className="space-y-2">
              <Label>Banner Image</Label>
              <FileUpload
                onUpload={handleImageUpload}
                accept="image/*"
                maxSize={5 * 1024 * 1024}
                maxFiles={1}
              />
              {uploadedImageUrl && (
                <div className="relative aspect-video rounded-lg overflow-hidden border">
                  <img
                    src={uploadedImageUrl}
                    alt="Preview"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <Input
                type="hidden"
                {...register("imageUrl")}
                value={uploadedImageUrl}
              />
              {errors.imageUrl && (
                <p className="text-sm text-red-500">{errors.imageUrl.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="link">Link (Optional)</Label>
              <Input id="link" {...register("link")} placeholder="https://..." />
              {errors.link && (
                <p className="text-sm text-red-500">{errors.link.message}</p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="order">Order</Label>
                <Input
                  id="order"
                  type="number"
                  {...register("order", { valueAsNumber: true })}
                />
                {errors.order && (
                  <p className="text-sm text-red-500">{errors.order.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="active">Status</Label>
                <select
                  id="active"
                  {...register("active", {
                    setValueAs: (v) => v === "true",
                  })}
                  className="w-full h-10 px-3 rounded-md border border-input bg-background"
                >
                  <option value="true">Active</option>
                  <option value="false">Inactive</option>
                </select>
              </div>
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
                ) : editingBanner ? (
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
              Are you sure you want to delete this banner? This action cannot be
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
