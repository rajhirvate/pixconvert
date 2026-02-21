'use client'

import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ConversionResult } from '@/lib/types'
import { formatFileSize, formatDuration, createDownloadLink } from '@/lib/utils'
import { 
  Download, 
  Eye, 
  EyeOff,
  CheckCircle,
  ArrowDown,
  ArrowUp
} from 'lucide-react'

interface ResultGalleryProps {
  results: ConversionResult[]
  onDownloadAll: () => void
  className?: string
}

export function ResultGallery({
  results,
  onDownloadAll,
  className,
}: ResultGalleryProps) {
  const [showBeforeAfter, setShowBeforeAfter] = useState(true)
  const successfulResults = results.filter(r => r.success)

  if (successfulResults.length === 0) {
    return null
  }

  const totalOriginalSize = successfulResults.reduce((sum, r) => sum + r.originalSize, 0)
  const totalConvertedSize = successfulResults.reduce((sum, r) => sum + r.convertedSize, 0)
  const totalSavings = totalOriginalSize - totalConvertedSize
  const savingsPercentage = (totalSavings / totalOriginalSize) * 100

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <CheckCircle className="h-5 w-5 text-green-500" />
            <span>Conversion Complete</span>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              size="sm"
              variant="outline"
              onClick={() => setShowBeforeAfter(!showBeforeAfter)}
            >
              {showBeforeAfter ? (
                <>
                  <EyeOff className="h-4 w-4 mr-1" />
                  Hide Comparison
                </>
              ) : (
                <>
                  <Eye className="h-4 w-4 mr-1" />
                  Show Comparison
                </>
              )}
            </Button>
            <Button size="sm" onClick={onDownloadAll}>
              <Download className="h-4 w-4 mr-1" />
              Download All
            </Button>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Summary Stats */}
        <div className="grid grid-cols-2 gap-4 p-4 bg-muted/50 rounded-lg">
          <div>
            <p className="text-sm font-medium">Total Size Reduction</p>
            <p className="text-2xl font-bold text-green-600">
              -{savingsPercentage.toFixed(1)}%
            </p>
            <p className="text-xs text-muted-foreground">
              {formatFileSize(totalSavings)} saved
            </p>
          </div>
          <div>
            <p className="text-sm font-medium">Files Processed</p>
            <p className="text-2xl font-bold">{successfulResults.length}</p>
            <p className="text-xs text-muted-foreground">
              {formatFileSize(totalOriginalSize)} → {formatFileSize(totalConvertedSize)}
            </p>
          </div>
        </div>

        {/* Individual Results */}
        <div className="grid gap-4">
          {successfulResults.map((result) => (
            <ResultItem
              key={result.id}
              result={result}
              showComparison={showBeforeAfter}
            />
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

interface ResultItemProps {
  result: ConversionResult
  showComparison: boolean
}

function ResultItem({ result, showComparison }: ResultItemProps) {
  const [originalPreview, setOriginalPreview] = useState<string | null>(null)
  const [convertedPreview, setConvertedPreview] = useState<string | null>(null)

  React.useEffect(() => {
    // Load original preview
    const reader1 = new FileReader()
    reader1.onload = () => setOriginalPreview(reader1.result as string)
    reader1.readAsDataURL(result.originalFile)

    // Load converted preview
    const reader2 = new FileReader()
    reader2.onload = () => setConvertedPreview(reader2.result as string)
    reader2.readAsDataURL(result.convertedBlob)
  }, [result])

  const handleDownload = () => {
    const extension = result.convertedBlob.type.split('/')[1]
    const filename = result.originalFile.name.replace(/\.[^/.]+$/, '') + `.${extension}`
    createDownloadLink(result.convertedBlob, filename)
  }

  const compressionRatio = ((result.originalSize - result.convertedSize) / result.originalSize * 100)

  return (
    <div className="border rounded-lg p-4 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h4 className="font-medium">{result.originalFile.name}</h4>
          <p className="text-sm text-muted-foreground">
            Converted in {formatDuration(result.duration)}
          </p>
        </div>
        <Button size="sm" onClick={handleDownload}>
          <Download className="h-4 w-4 mr-1" />
          Download
        </Button>
      </div>

      {/* Before/After Comparison */}
      {showComparison && originalPreview && convertedPreview && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h5 className="text-sm font-medium flex items-center">
                <ArrowUp className="h-4 w-4 mr-1 text-red-500" />
                Original
              </h5>
              <span className="text-sm text-muted-foreground">
                {formatFileSize(result.originalSize)}
              </span>
            </div>
            <div className="aspect-video rounded-lg overflow-hidden bg-muted">
              <img
                src={originalPreview}
                alt="Original"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h5 className="text-sm font-medium flex items-center">
                <ArrowDown className="h-4 w-4 mr-1 text-green-500" />
                Converted
              </h5>
              <span className="text-sm text-muted-foreground">
                {formatFileSize(result.convertedSize)}
                {compressionRatio > 0 && (
                  <span className="ml-1 text-green-600">
                    (-{compressionRatio.toFixed(1)}%)
                  </span>
                )}
              </span>
            </div>
            <div className="aspect-video rounded-lg overflow-hidden bg-muted">
              <img
                src={convertedPreview}
                alt="Converted"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      )}

      {/* File Info */}
      <div className="grid grid-cols-2 gap-4 text-sm">
        <div>
          <p className="font-medium">Original</p>
          <p className="text-muted-foreground">
            {formatFileSize(result.originalSize)}
          </p>
        </div>
        <div>
          <p className="font-medium">Converted</p>
          <p className="text-muted-foreground">
            {formatFileSize(result.convertedSize)}
          </p>
        </div>
      </div>
    </div>
  )
}
