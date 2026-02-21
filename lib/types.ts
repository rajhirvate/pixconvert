export interface ConversionOptions {
  format: 'png' | 'webp' | 'jpg' | 'avif' | 'gif' | 'bmp' | 'tiff' | 'pdf' | 'mp4' | 'avi'
  quality: number // 0-100
  resize?: {
    width?: number
    height?: number
    keepAspectRatio: boolean
  }
  stripMetadata: boolean
  colorSpace: 'keep' | 'srgb'
}

export interface ConversionResult {
  id: string
  originalFile: File
  convertedBlob: Blob
  originalSize: number
  convertedSize: number
  duration: number
  success: boolean
  error?: string
}

export interface ConversionProgress {
  id: string
  progress: number // 0-100
  status: 'pending' | 'processing' | 'completed' | 'error'
  error?: string
}

export interface FileQueueItem {
  id: string
  file: File
  progress: ConversionProgress
  result?: ConversionResult
}

export type SupportedFormat =
  | 'jpg'
  | 'png'
  | 'webp'
  | 'avif'
  | 'gif'
  | 'bmp'
  | 'tiff'
  | 'pdf'
  | 'mp4'
  | 'avi'
  | 'heic'
  | 'heif'

export interface ToolConfig {
  id: string
  name: string
  description: string
  fromFormat: SupportedFormat
  toFormat: SupportedFormat
  route: string
  defaultOptions: ConversionOptions
}

export interface Preset {
  name: string
  description: string
  options: ConversionOptions
}

export interface FAQItem {
  question: string
  answer: string
}

export interface SEOData {
  title: string
  description: string
  keywords: string[]
  faq: FAQItem[]
}
