'use client'

import React, { useCallback, useState } from 'react'
import { useDropzone } from 'react-dropzone'
import { Upload, X, FileImage } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { cn, formatFileSize, isValidImageFile } from '@/lib/utils'
import { FileQueueItem } from '@/lib/types'

interface UploaderProps {
  onFilesAdded: (files: FileQueueItem[]) => void
  maxFiles?: number
  acceptedTypes?: string[]
  className?: string
}

export function Uploader({
  onFilesAdded,
  maxFiles = 20,
  acceptedTypes = [
    'image/jpeg',
    'image/jpg',
    'image/png',
    'image/webp',
    'image/avif',
    'image/gif',
    'image/bmp',
    'image/x-ms-bmp',
    'image/tiff',
    'application/pdf',
    'video/mp4',
    'video/x-msvideo',
    'image/heic',
    'image/heif',
    'image/heic-sequence',
    'image/heif-sequence',
  ],
  className,
}: UploaderProps) {
  const [isDragActive, setIsDragActive] = useState(false)
  const supportedFormats = Array.from(
    new Set(
      acceptedTypes.map((type) => {
        if (type === 'image/jpeg' || type === 'image/jpg') return 'JPG'
        if (type === 'image/png') return 'PNG'
        if (type === 'image/webp') return 'WEBP'
        if (type === 'image/avif') return 'AVIF'
        if (type === 'image/gif') return 'GIF'
        if (type === 'image/bmp' || type === 'image/x-ms-bmp') return 'BMP'
        if (type === 'image/tiff') return 'TIFF'
        if (type === 'application/pdf') return 'PDF'
        if (type === 'video/mp4') return 'MP4'
        if (type === 'video/x-msvideo') return 'AVI'
        if (type === 'image/heic' || type === 'image/heic-sequence') return 'HEIC'
        if (type === 'image/heif' || type === 'image/heif-sequence') return 'HEIF'
        return type.toUpperCase()
      })
    )
  ).join(', ')

  const onDrop = useCallback(
    (acceptedFiles: File[], rejectedFiles: any[]) => {
      setIsDragActive(false)
      
      const validFiles = acceptedFiles.filter(isValidImageFile)
      const newQueueItems: FileQueueItem[] = validFiles.map((file) => ({
        id: Math.random().toString(36).substr(2, 9),
        file,
        progress: {
          id: Math.random().toString(36).substr(2, 9),
          progress: 0,
          status: 'pending',
        },
      }))

      onFilesAdded(newQueueItems)

      // Handle rejected files
      if (rejectedFiles.length > 0) {
        const errors = rejectedFiles.map((rejected) => {
          if (rejected.errors.some((e: any) => e.code === 'file-too-large')) {
            return `${rejected.file.name} is too large (max 50MB)`
          }
          if (rejected.errors.some((e: any) => e.code === 'file-invalid-type')) {
            return `${rejected.file.name} is not a supported image format`
          }
          return `${rejected.file.name} was rejected`
        })
        
        // You might want to show these errors in a toast
        console.warn('Rejected files:', errors)
      }
    },
    [onFilesAdded]
  )

  const { getRootProps, getInputProps, isDragReject, open } = useDropzone({
    onDrop,
    onDragEnter: () => setIsDragActive(true),
    onDragLeave: () => setIsDragActive(false),
    accept: acceptedTypes.reduce((acc, type) => {
      acc[type] = []
      return acc
    }, {} as Record<string, string[]>),
    maxFiles,
    maxSize: 50 * 1024 * 1024, // 50MB
    multiple: true,
    noClick: true,
  })

  return (
    <div className={cn('w-full', className)}>
      <Card
        {...getRootProps()}
        className={cn(
          'file-drop-zone transition-all duration-200',
          isDragActive && 'drag-over',
          isDragReject && 'border-destructive bg-destructive/5',
          className
        )}
      >
        <CardContent className="flex flex-col items-center justify-center p-8 text-center">
          <input {...getInputProps()} />
          
          <div className="mb-4 rounded-full bg-primary/10 p-4">
            <Upload className="h-8 w-8 text-primary" />
          </div>
          
          <h3 className="mb-2 text-lg font-semibold">
            {isDragActive ? 'Drop images here' : 'Upload Images'}
          </h3>
          
          <p className="mb-4 text-sm text-muted-foreground">
            Drag and drop images here, or click to select files
          </p>
          
          <div className="mb-4 text-xs text-muted-foreground">
            <p>Supported formats: {supportedFormats}</p>
            <p>Max file size: 50MB • Max files: {maxFiles}</p>
          </div>
          
          <Button onClick={open} variant="outline" size="sm" type="button">
            <FileImage className="mr-2 h-4 w-4" />
            Choose Files
          </Button>
        </CardContent>
      </Card>
      
      {isDragReject && (
        <div className="mt-2 flex items-center gap-2 text-sm text-destructive">
          <X className="h-4 w-4" />
          Some files were rejected. Please check file types and sizes.
        </div>
      )}
    </div>
  )
}

interface FilePreviewProps {
  file: File
  onRemove: () => void
  className?: string
}

export function FilePreview({ file, onRemove, className }: FilePreviewProps) {
  const [preview, setPreview] = useState<string | null>(null)

  React.useEffect(() => {
    const reader = new FileReader()
    reader.onload = () => setPreview(reader.result as string)
    reader.readAsDataURL(file)
  }, [file])

  return (
    <Card className={cn('overflow-hidden', className)}>
      <div className="relative">
        {preview && (
          <img
            src={preview}
            alt={file.name}
            className="h-24 w-full object-cover"
          />
        )}
        <Button
          size="icon"
          variant="destructive"
          className="absolute right-2 top-2 h-6 w-6"
          onClick={onRemove}
        >
          <X className="h-3 w-3" />
        </Button>
      </div>
      <div className="p-2">
        <p className="truncate text-xs font-medium">{file.name}</p>
        <p className="text-xs text-muted-foreground">
          {formatFileSize(file.size)}
        </p>
      </div>
    </Card>
  )
}
