'use client'

import React, { useState, useCallback, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Uploader } from './uploader'
import { ConversionOptionsComponent } from './conversion-options'
import { FileList } from './file-list'
import { ResultGallery } from './result-gallery'
import { ToolConfig, FileQueueItem, ConversionResult, ConversionOptions } from '@/lib/types'
import { convertImage } from '@/lib/convert'
import { createDownloadLink, generateId } from '@/lib/utils'
import { useToast } from '@/hooks/use-toast'
import JSZip from 'jszip'
import { 
  Download, 
  Play, 
  Square, 
  AlertCircle,
  Shield,
  Zap
} from 'lucide-react'

const FORMAT_ACCEPTED_TYPES: Record<string, string[]> = {
  jpg: ['image/jpeg', 'image/jpg'],
  png: ['image/png'],
  webp: ['image/webp'],
  avif: ['image/avif'],
  gif: ['image/gif'],
  bmp: ['image/bmp', 'image/x-ms-bmp'],
  tiff: ['image/tiff'],
  pdf: ['application/pdf'],
  mp4: ['video/mp4'],
  avi: ['video/x-msvideo'],
  heic: ['image/heic', 'image/heic-sequence'],
  heif: ['image/heif', 'image/heif-sequence'],
}

const MIME_EXTENSION_MAP: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/jpg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/avif': 'avif',
  'image/gif': 'gif',
  'image/bmp': 'bmp',
  'image/x-ms-bmp': 'bmp',
  'image/tiff': 'tiff',
  'application/pdf': 'pdf',
  'video/mp4': 'mp4',
  'video/x-msvideo': 'avi',
}

function getExtensionFromMime(type: string): string {
  return MIME_EXTENSION_MAP[type] || type.split('/')[1] || 'bin'
}

interface ConverterPageProps {
  tool: ToolConfig
  className?: string
}

export function ConverterPage({ tool, className }: ConverterPageProps) {
  const router = useRouter()
  const { toast } = useToast()
  const [files, setFiles] = useState<FileQueueItem[]>([])
  const [results, setResults] = useState<ConversionResult[]>([])
  const [options, setOptions] = useState<ConversionOptions>(tool.defaultOptions)
  const [isConverting, setIsConverting] = useState(false)
  const [isDownloading, setIsDownloading] = useState(false)

  // Remove the conversion manager setup since we'll use direct conversion

  const handleFilesAdded = useCallback((newFiles: FileQueueItem[]) => {
    setFiles(prev => [...prev, ...newFiles])
  }, [])

  const handleRemoveFile = useCallback((id: string) => {
    setFiles(prev => prev.filter(file => file.id !== id))
    setResults(prev => prev.filter(result => result.id !== id))
  }, [])

  const handleRetryFile = useCallback(async (id: string) => {
    const file = files.find(f => f.id === id)
    if (!file) return

    setFiles(prev => prev.map(f => 
      f.id === id 
        ? { ...f, progress: { ...f.progress, status: 'processing', progress: 0 }, result: undefined }
        : f
    ))

    try {
      const result = await convertImage(file.file, options, (progress) => {
        setFiles(prev => prev.map(f => 
          f.id === id 
            ? { ...f, progress: { ...f.progress, progress, status: 'processing' } }
            : f
        ))
      })
      
      setFiles(prev => prev.map(f => 
        f.id === id 
          ? { ...f, result, progress: { ...f.progress, status: 'completed' } }
          : f
      ))
      setResults(prev => [...prev.filter(r => r.id !== id), result])
    } catch (error) {
      setFiles(prev => prev.map(f => 
        f.id === id 
          ? { 
              ...f, 
              progress: { 
                ...f.progress, 
                status: 'error', 
                error: error instanceof Error ? error.message : 'Unknown error' 
              } 
            }
          : f
      ))
    }
  }, [files, options])

  const handleDownloadFile = useCallback((result: ConversionResult) => {
    const extension = getExtensionFromMime(result.convertedBlob.type)
    const filename = result.originalFile.name.replace(/\.[^/.]+$/, '') + `.${extension}`
    createDownloadLink(result.convertedBlob, filename)
  }, [])

  const handleStartConversion = async () => {
    if (files.length === 0) {
      toast({
        title: "No Files Selected",
        description: "Please select some images to convert.",
        variant: "destructive",
      })
      return
    }

    setIsConverting(true)
    setResults([])

    try {
      const pendingFiles = files.filter(f => f.progress.status === 'pending')
      
      for (const file of pendingFiles) {
        // Update status to processing
        setFiles(prev => prev.map(f => 
          f.id === file.id 
            ? { ...f, progress: { ...f.progress, status: 'processing', progress: 0 } }
            : f
        ))

        try {
          const result = await convertImage(file.file, options, (progress) => {
            setFiles(prev => prev.map(f => 
              f.id === file.id 
                ? { ...f, progress: { ...f.progress, progress, status: 'processing' } }
                : f
            ))
          })
          
          // Update with result
          setFiles(prev => prev.map(f => 
            f.id === file.id 
              ? { ...f, result, progress: { ...f.progress, status: 'completed' } }
              : f
          ))
          setResults(prev => [...prev, result])
        } catch (error) {
          setFiles(prev => prev.map(f => 
            f.id === file.id 
              ? { 
                  ...f, 
                  progress: { 
                    ...f.progress, 
                    status: 'error', 
                    error: error instanceof Error ? error.message : 'Unknown error' 
                  } 
                }
              : f
          ))
        }
      }
    } catch (error) {
      toast({
        title: "Conversion Error",
        description: "Some files failed to convert. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsConverting(false)
    }
  }

  const handleDownloadAll = async () => {
    const successfulResults = results.filter(r => r.success)
    if (successfulResults.length === 0) {
      toast({
        title: "No Files to Download",
        description: "Please convert some files first.",
        variant: "destructive",
      })
      return
    }

    if (successfulResults.length === 1) {
      handleDownloadFile(successfulResults[0])
      return
    }

    setIsDownloading(true)
    try {
      const zip = new JSZip()
      
      for (const result of successfulResults) {
        const extension = getExtensionFromMime(result.convertedBlob.type)
        const filename = result.originalFile.name.replace(/\.[^/.]+$/, '') + `.${extension}`
        zip.file(filename, result.convertedBlob)
      }

      const zipBlob = await zip.generateAsync({ type: 'blob' })
      createDownloadLink(zipBlob, `${tool.name.toLowerCase().replace(/\s+/g, '-')}-converted.zip`)
      
      toast({
        title: "Download Complete",
        description: `Downloaded ${successfulResults.length} converted files.`,
      })
    } catch (error) {
      toast({
        title: "Download Failed",
        description: "Failed to create ZIP file. Please try downloading files individually.",
        variant: "destructive",
      })
    } finally {
      setIsDownloading(false)
    }
  }

  const handleCancelConversion = () => {
    // For now, just stop the conversion process
    setIsConverting(false)
  }

  const completedCount = files.filter(f => f.result?.success).length
  const totalCount = files.length

  return (
    <div className={className}>
      {/* Header */}
      <div className="mb-8 text-center">
        <h1 className="mb-4 text-4xl font-bold tracking-tight">
          {tool.name}
        </h1>
        <p className="mb-6 text-lg text-muted-foreground max-w-2xl mx-auto">
          {tool.description}
        </p>
        
        {/* Trust Signals */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Shield className="h-4 w-4 text-green-500" />
            <span>100% Private</span>
          </div>
          <div className="flex items-center gap-2">
            <Zap className="h-4 w-4 text-blue-500" />
            <span>Instant Conversion</span>
          </div>
          <div className="flex items-center gap-2">
            <AlertCircle className="h-4 w-4 text-orange-500" />
            <span>No Upload Required</span>
          </div>
        </div>
      </div>

      {/* Privacy Notice */}
      <Card className="mb-8 bg-green-50 border-green-200 dark:bg-green-950 dark:border-green-800">
        <CardContent className="flex items-center gap-3 p-4">
          <Shield className="h-5 w-5 text-green-600" />
          <div>
            <p className="font-medium text-green-800 dark:text-green-200">
              Your privacy is protected
            </p>
            <p className="text-sm text-green-700 dark:text-green-300">
              We process images entirely in your browser. Nothing is uploaded to our servers.
            </p>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Upload & Options */}
        <div className="lg:col-span-1 space-y-6">
          <Uploader
            onFilesAdded={handleFilesAdded}
            acceptedTypes={FORMAT_ACCEPTED_TYPES[tool.fromFormat]}
          />
          <ConversionOptionsComponent
            options={options}
            onOptionsChange={setOptions}
            fromFormat={tool.fromFormat}
            toFormat={tool.toFormat}
          />
        </div>

        {/* Right Column - File List & Results */}
        <div className="lg:col-span-2 space-y-6">
          <FileList
            files={files}
            onRemoveFile={handleRemoveFile}
            onRetryFile={handleRetryFile}
            onDownloadFile={handleDownloadFile}
          />

          {/* Action Bar */}
          {files.length > 0 && (
            <Card>
              <CardContent className="flex items-center justify-between p-4">
                <div className="flex items-center gap-4">
                  <span className="text-sm font-medium">
                    {completedCount} of {totalCount} files converted
                  </span>
                  {results.length > 0 && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={handleDownloadAll}
                      disabled={isDownloading || completedCount === 0}
                    >
                      <Download className="h-4 w-4 mr-2" />
                      {isDownloading ? 'Downloading...' : 'Download All'}
                    </Button>
                  )}
                </div>
                
                <div className="flex items-center gap-2">
                  {isConverting ? (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={handleCancelConversion}
                    >
                      <Square className="h-4 w-4 mr-2" />
                      Cancel
                    </Button>
                  ) : (
                    <Button
                      size="sm"
                      onClick={handleStartConversion}
                      disabled={files.filter(f => f.progress.status === 'pending').length === 0}
                    >
                      <Play className="h-4 w-4 mr-2" />
                      Convert All
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Results */}
          {results.length > 0 && (
            <ResultGallery
              results={results}
              onDownloadAll={handleDownloadAll}
            />
          )}
        </div>
      </div>
    </div>
  )
}
