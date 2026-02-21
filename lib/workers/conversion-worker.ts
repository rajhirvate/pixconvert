// Web Worker for image conversion
// This worker handles the heavy lifting of image processing

import { ConversionOptions, ConversionResult } from '../types'

interface ConversionMessage {
  type: 'convert'
  id: string
  fileData: ArrayBuffer
  fileName: string
  fileType: string
  options: ConversionOptions
}

interface ProgressMessage {
  type: 'progress'
  id: string
  progress: number
}

interface ResultMessage {
  type: 'result'
  id: string
  result: ConversionResult
}

type WorkerMessage = ConversionMessage | ProgressMessage | ResultMessage

self.onmessage = async (event: MessageEvent<ConversionMessage>) => {
  const { type, id, fileData, fileName, fileType, options } = event.data

  if (type === 'convert') {
    try {
      await convertImage(id, fileData, fileName, fileType, options)
    } catch (error) {
      const errorResult: ConversionResult = {
        id,
        originalFile: new File([fileData], fileName, { type: fileType }),
        convertedBlob: new Blob(),
        originalSize: fileData.byteLength,
        convertedSize: 0,
        duration: 0,
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      }

      self.postMessage({
        type: 'result',
        id,
        result: errorResult,
      } as ResultMessage)
    }
  }
}

async function convertImage(
  id: string,
  fileData: ArrayBuffer,
  fileName: string,
  fileType: string,
  options: ConversionOptions
) {
  const startTime = Date.now()

  // Send progress updates
  self.postMessage({ type: 'progress', id, progress: 10 } as ProgressMessage)

  // Create image from array buffer
  const blob = new Blob([fileData], { type: fileType })
  const image = await loadImage(blob)

  self.postMessage({ type: 'progress', id, progress: 30 } as ProgressMessage)

  // Create canvas
  const canvas = new OffscreenCanvas(image.width, image.height)
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Failed to get canvas context')

  self.postMessage({ type: 'progress', id, progress: 50 } as ProgressMessage)

  // Handle resizing
  let { width, height } = image
  if (options.resize) {
    if (options.resize.keepAspectRatio) {
      const aspectRatio = width / height
      if (options.resize.width) {
        width = options.resize.width
        height = width / aspectRatio
      } else if (options.resize.height) {
        height = options.resize.height
        width = height * aspectRatio
      }
    } else {
      width = options.resize.width || width
      height = options.resize.height || height
    }
  }

  canvas.width = width
  canvas.height = height

  // Draw image
  ctx.imageSmoothingEnabled = true
  ctx.imageSmoothingQuality = 'high'
  ctx.drawImage(image, 0, 0, width, height)

  self.postMessage({ type: 'progress', id, progress: 70 } as ProgressMessage)

  // Convert to target format
  const mimeType = getMimeType(options.format)
  const quality = options.quality / 100

  const convertedBlob = await canvas.convertToBlob({
    type: mimeType,
    quality,
  })

  self.postMessage({ type: 'progress', id, progress: 90 } as ProgressMessage)

  // Handle metadata stripping if needed
  let finalBlob = convertedBlob
  if (options.stripMetadata) {
    // Re-encode without metadata
    const cleanImage = await loadImage(convertedBlob)
    const cleanCanvas = new OffscreenCanvas(cleanImage.width, cleanImage.height)
    const cleanCtx = cleanCanvas.getContext('2d')
    if (!cleanCtx) throw new Error('Failed to get clean canvas context')

    cleanCanvas.width = cleanImage.width
    cleanCanvas.height = cleanImage.height
    cleanCtx.drawImage(cleanImage, 0, 0)

    finalBlob = await cleanCanvas.convertToBlob({
      type: mimeType,
      quality,
    })
  }

  self.postMessage({ type: 'progress', id, progress: 100 } as ProgressMessage)

  const result: ConversionResult = {
    id,
    originalFile: new File([fileData], fileName, { type: fileType }),
    convertedBlob: finalBlob,
    originalSize: fileData.byteLength,
    convertedSize: finalBlob.size,
    duration: Date.now() - startTime,
    success: true,
  }

  self.postMessage({
    type: 'result',
    id,
    result,
  } as ResultMessage)
}

function loadImage(blob: Blob): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = reject
    img.src = URL.createObjectURL(blob)
  })
}

function getMimeType(format: string): string {
  switch (format) {
    case 'jpg':
      return 'image/jpeg'
    case 'png':
      return 'image/png'
    case 'webp':
      return 'image/webp'
    default:
      throw new Error(`Unsupported format: ${format}`)
  }
}
