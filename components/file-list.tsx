'use client'

import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Button } from '@/components/ui/button'
import { FileQueueItem, ConversionResult } from '@/lib/types'
import { formatFileSize, formatDuration } from '@/lib/utils'
import { 
  X, 
  CheckCircle, 
  AlertCircle, 
  Clock, 
  Download,
  RotateCcw,
  Image as ImageIcon
} from 'lucide-react'

interface FileListProps {
  files: FileQueueItem[]
  onRemoveFile: (id: string) => void
  onRetryFile: (id: string) => void
  onDownloadFile: (result: ConversionResult) => void
  className?: string
}

export function FileList({
  files,
  onRemoveFile,
  onRetryFile,
  onDownloadFile,
  className,
}: FileListProps) {
  if (files.length === 0) {
    return (
      <Card className={className}>
        <CardContent className="flex flex-col items-center justify-center p-8 text-center">
          <ImageIcon className="mb-4 h-12 w-12 text-muted-foreground" />
          <h3 className="mb-2 text-lg font-semibold">No files selected</h3>
          <p className="text-sm text-muted-foreground">
            Upload some images to get started
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          Files ({files.length})
          <span className="text-sm font-normal text-muted-foreground">
            {files.filter(f => f.result?.success).length} converted
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {files.map((item) => (
          <FileItem
            key={item.id}
            item={item}
            onRemove={() => onRemoveFile(item.id)}
            onRetry={() => onRetryFile(item.id)}
            onDownload={onDownloadFile}
          />
        ))}
      </CardContent>
    </Card>
  )
}

interface FileItemProps {
  item: FileQueueItem
  onRemove: () => void
  onRetry: () => void
  onDownload: (result: ConversionResult) => void
}

function FileItem({ item, onRemove, onRetry, onDownload }: FileItemProps) {
  const { file, progress, result } = item

  const getStatusIcon = () => {
    switch (progress.status) {
      case 'completed':
        return result?.success ? (
          <CheckCircle className="h-5 w-5 text-green-500" />
        ) : (
          <AlertCircle className="h-5 w-5 text-destructive" />
        )
      case 'processing':
        return <Clock className="h-5 w-5 text-primary animate-spin" />
      case 'error':
        return <AlertCircle className="h-5 w-5 text-destructive" />
      default:
        return <Clock className="h-5 w-5 text-muted-foreground" />
    }
  }

  const getStatusText = () => {
    switch (progress.status) {
      case 'completed':
        return result?.success ? 'Completed' : 'Failed'
      case 'processing':
        return 'Converting...'
      case 'error':
        return 'Error'
      default:
        return 'Pending'
    }
  }

  const compressionRatio = result ? 
    ((result.originalSize - result.convertedSize) / result.originalSize * 100) : 0

  return (
    <div className="rounded-lg border p-4 space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          {getStatusIcon()}
          <div>
            <p className="font-medium text-sm truncate max-w-[200px]">
              {file.name}
            </p>
            <p className="text-xs text-muted-foreground">
              {formatFileSize(file.size)}
            </p>
          </div>
        </div>
        <Button
          size="sm"
          variant="ghost"
          onClick={onRemove}
          className="h-8 w-8 p-0"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>

      {/* Progress Bar */}
      {progress.status === 'processing' && (
        <div className="space-y-2">
          <Progress value={progress.progress} className="h-2" />
          <p className="text-xs text-muted-foreground">
            {progress.progress}% complete
          </p>
        </div>
      )}

      {/* Results */}
      {result && (
        <div className="space-y-2">
          {result.success ? (
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center space-x-4">
                <span className="text-green-600">
                  {formatFileSize(result.convertedSize)}
                </span>
                {compressionRatio > 0 && (
                  <span className="text-green-600 font-medium">
                    -{compressionRatio.toFixed(1)}%
                  </span>
                )}
                <span className="text-muted-foreground">
                  {formatDuration(result.duration)}
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <Button
                  size="sm"
                  onClick={() => onDownload(result)}
                  className="h-8"
                >
                  <Download className="h-3 w-3 mr-1" />
                  Download
                </Button>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-between">
              <p className="text-sm text-destructive">
                Error: {result.error || 'Conversion failed'}
              </p>
              <Button
                size="sm"
                variant="outline"
                onClick={onRetry}
                className="h-8"
              >
                <RotateCcw className="h-3 w-3 mr-1" />
                Retry
              </Button>
            </div>
          )}
        </div>
      )}

      {/* Error State */}
      {progress.status === 'error' && progress.error && (
        <div className="flex items-center justify-between">
          <p className="text-sm text-destructive">
            Error: {progress.error}
          </p>
          <Button
            size="sm"
            variant="outline"
            onClick={onRetry}
            className="h-8"
          >
            <RotateCcw className="h-3 w-3 mr-1" />
            Retry
          </Button>
        </div>
      )}
    </div>
  )
}
