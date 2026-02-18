"use client"

import { useState, useCallback } from "react"
import { useDropzone } from "react-dropzone"
import { motion, AnimatePresence } from "framer-motion"
import { Upload, X, File, CheckCircle2, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface FileUploadProps {
  onUpload: (files: File[]) => Promise<void>
  accept?: string
  maxSize?: number
  maxFiles?: number
  className?: string
}

interface UploadingFile {
  file: File
  progress: number
  status: "uploading" | "success" | "error"
  error?: string
}

export default function FileUpload({
  onUpload,
  accept = "image/*,application/pdf",
  maxSize = 10 * 1024 * 1024, // 10MB
  maxFiles = 5,
  className
}: FileUploadProps) {
  const [uploadingFiles, setUploadingFiles] = useState<UploadingFile[]>([])

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    const newFiles: UploadingFile[] = acceptedFiles.map(file => ({
      file,
      progress: 0,
      status: "uploading" as const
    }))

    setUploadingFiles(prev => [...prev, ...newFiles])

    try {
      await onUpload(acceptedFiles)
      
      setUploadingFiles(prev => 
        prev.map(uf => 
          acceptedFiles.includes(uf.file) 
            ? { ...uf, progress: 100, status: "success" as const }
            : uf
        )
      )

      setTimeout(() => {
        setUploadingFiles(prev => 
          prev.filter(uf => !acceptedFiles.includes(uf.file))
        )
      }, 2000)
    } catch (error) {
      setUploadingFiles(prev => 
        prev.map(uf => 
          acceptedFiles.includes(uf.file) 
            ? { 
                ...uf, 
                status: "error" as const, 
                error: error instanceof Error ? error.message : "Upload failed" 
              }
            : uf
        )
      )
    }
  }, [onUpload])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: accept.split(',').reduce((acc, type) => ({ ...acc, [type.trim()]: [] }), {}),
    maxSize,
    maxFiles
  })

  const removeFile = (file: File) => {
    setUploadingFiles(prev => prev.filter(uf => uf.file !== file))
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i]
  }

  return (
    <div className={cn("w-full space-y-4", className)}>
      <div
        {...getRootProps()}
        className={cn(
          "relative border-2 border-dashed rounded-lg p-8 transition-colors cursor-pointer",
          "hover:border-primary/50 hover:bg-primary/5",
          isDragActive && "border-primary bg-primary/10",
          "focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
        )}
        role="button"
        aria-label="Upload files"
        tabIndex={0}
      >
        <input {...getInputProps()} />
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center justify-center text-center"
        >
          <Upload className={cn(
            "h-12 w-12 mb-4 transition-colors",
            isDragActive ? "text-primary" : "text-muted-foreground"
          )} />
          <h3 className="text-lg font-semibold mb-2">
            {isDragActive ? "Drop files here" : "Upload files"}
          </h3>
          <p className="text-sm text-muted-foreground mb-4">
            Drag and drop files here, or click to browse
          </p>
          <p className="text-xs text-muted-foreground">
            Max file size: {formatFileSize(maxSize)} • Max files: {maxFiles}
          </p>
        </motion.div>
      </div>

      <AnimatePresence>
        {uploadingFiles.length > 0 && (
          <div className="space-y-2">
            {uploadingFiles.map((uploadingFile, index) => (
              <motion.div
                key={`${uploadingFile.file.name}-${index}`}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="bg-card border rounded-lg p-4"
              >
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0">
                    {uploadingFile.status === "success" ? (
                      <CheckCircle2 className="h-5 w-5 text-green-500" />
                    ) : uploadingFile.status === "error" ? (
                      <AlertCircle className="h-5 w-5 text-red-500" />
                    ) : (
                      <File className="h-5 w-5 text-primary" />
                    )}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-sm font-medium truncate">
                        {uploadingFile.file.name}
                      </p>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6 flex-shrink-0"
                        onClick={() => removeFile(uploadingFile.file)}
                        aria-label="Remove file"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                    
                    <p className="text-xs text-muted-foreground mb-2">
                      {formatFileSize(uploadingFile.file.size)}
                    </p>

                    {uploadingFile.status === "uploading" && (
                      <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                        <motion.div
                          className="bg-primary h-full"
                          initial={{ width: "0%" }}
                          animate={{ width: `${uploadingFile.progress}%` }}
                          transition={{ duration: 0.3 }}
                        />
                      </div>
                    )}

                    {uploadingFile.status === "error" && (
                      <p className="text-xs text-red-500">
                        {uploadingFile.error}
                      </p>
                    )}

                    {uploadingFile.status === "success" && (
                      <p className="text-xs text-green-500">
                        Upload complete
                      </p>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
