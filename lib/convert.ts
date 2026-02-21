import { ConversionOptions, ConversionResult } from './types'

type FfmpegHelpers = {
  FFmpeg: typeof import('@ffmpeg/ffmpeg').FFmpeg
  fetchFile: typeof import('@ffmpeg/util').fetchFile
  toBlobURL: typeof import('@ffmpeg/util').toBlobURL
}

let ffmpegInstance: any | null = null
let ffmpegLoading: Promise<void> | null = null
let ffmpegHelpersPromise: Promise<FfmpegHelpers> | null = null
let pdfWorkerConfigured = false
const PDFJS_VERSION = '5.4.624'
const PDFJS_CDN_BASE = `https://cdn.jsdelivr.net/npm/pdfjs-dist@${PDFJS_VERSION}/legacy/build`
let pdfjsModulePromise: Promise<typeof import('pdfjs-dist/legacy/build/pdf.mjs')> | null = null
let pdfLibPromise: Promise<typeof import('pdf-lib')> | null = null
let utifPromise: Promise<typeof import('utif')> | null = null
let bmpPromise: Promise<typeof import('bmp-js')> | null = null
let heic2anyPromise: Promise<typeof import('heic2any')> | null = null

async function loadPdfLib() {
  if (!pdfLibPromise) {
    pdfLibPromise = import('pdf-lib')
  }
  return pdfLibPromise
}

async function loadUtif() {
  if (!utifPromise) {
    utifPromise = import('utif')
  }
  const mod = await utifPromise
  return (mod as any).default ?? mod
}

async function loadBmp() {
  if (!bmpPromise) {
    bmpPromise = import('bmp-js')
  }
  const mod = await bmpPromise
  return (mod as any).default ?? mod
}

async function loadFfmpegHelpers(): Promise<FfmpegHelpers> {
  if (!ffmpegHelpersPromise) {
    ffmpegHelpersPromise = Promise.all([
      import('@ffmpeg/ffmpeg'),
      import('@ffmpeg/util'),
    ]).then(([ffmpegMod, utilMod]) => ({
      FFmpeg: ffmpegMod.FFmpeg,
      fetchFile: utilMod.fetchFile,
      toBlobURL: utilMod.toBlobURL,
    }))
  }
  return ffmpegHelpersPromise
}

async function loadHeic2Any() {
  if (!heic2anyPromise) {
    heic2anyPromise = import('heic2any')
  }
  const mod = await heic2anyPromise
  return (mod as any).default ?? mod
}

async function getFFmpeg() {
  const { FFmpeg, toBlobURL } = await loadFfmpegHelpers()
  if (!ffmpegInstance) {
    ffmpegInstance = new FFmpeg()
  }
  if (!ffmpegInstance.loaded) {
    if (!ffmpegLoading) {
      ffmpegLoading = (async () => {
        const baseURL = 'https://unpkg.com/@ffmpeg/core@0.12.9/dist/umd'
        const coreURL = await toBlobURL(`${baseURL}/ffmpeg-core.js`, 'text/javascript')
        const wasmURL = await toBlobURL(`${baseURL}/ffmpeg-core.wasm`, 'application/wasm')
        await ffmpegInstance!.load({ coreURL, wasmURL })
      })()
    }
    await ffmpegLoading
  }
  return ffmpegInstance
}

async function getPdfjs() {
  if (!pdfjsModulePromise) {
    pdfjsModulePromise = import(
      /* webpackIgnore: true */ `${PDFJS_CDN_BASE}/pdf.min.mjs`
    ) as Promise<typeof import('pdfjs-dist/legacy/build/pdf.mjs')>
  }
  return pdfjsModulePromise
}

async function ensurePdfWorker() {
  if (!pdfWorkerConfigured) {
    const pdfjs = await getPdfjs()
    pdfjs.GlobalWorkerOptions.workerSrc = `${PDFJS_CDN_BASE}/pdf.worker.min.mjs`
    pdfWorkerConfigured = true
  }
}

export async function convertImage(
  file: File,
  options: ConversionOptions,
  onProgress?: (progress: number) => void
): Promise<ConversionResult> {
  const startTime = Date.now()
  const id = Math.random().toString(36).substr(2, 9)

  try {
    onProgress?.(5)

    let convertedBlob: Blob

    if (isVideoFile(file)) {
      if (options.format !== 'gif') {
        throw new Error('Video inputs can only be converted to GIF for now.')
      }
      convertedBlob = await convertVideoToGif(file, options, onProgress)
    } else if (isGifFile(file) && (options.format === 'mp4' || options.format === 'avi')) {
      convertedBlob = await convertGifToVideo(file, options.format, options, onProgress)
    } else {
      const sourceCanvas = await getSourceCanvas(file, options)
      onProgress?.(40)
      const canvas = applyResize(sourceCanvas, options)
      onProgress?.(55)
      convertedBlob = await encodeFromCanvas(canvas, options, onProgress)
    }

    onProgress?.(100)

    const result: ConversionResult = {
      id,
      originalFile: file,
      convertedBlob,
      originalSize: file.size,
      convertedSize: convertedBlob.size,
      duration: Date.now() - startTime,
      success: true,
    }

    return result
  } catch (error) {
    const result: ConversionResult = {
      id,
      originalFile: file,
      convertedBlob: new Blob(),
      originalSize: file.size,
      convertedSize: 0,
      duration: Date.now() - startTime,
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    }
    
    onProgress?.(100)
    return result
  }
}

async function getSourceCanvas(
  file: File,
  options: ConversionOptions
): Promise<HTMLCanvasElement> {
  if (isPdfFile(file)) {
    return renderPdfToCanvas(file)
  }
  if (isTiffFile(file)) {
    return renderTiffToCanvas(file)
  }
  const image = isHeicOrHeif(file)
    ? await loadImageFromBlob(await decodeHeic(file, options.format))
    : await loadImage(file)
  return drawImageToCanvas(image, options)
}

function applyResize(canvas: HTMLCanvasElement, options: ConversionOptions): HTMLCanvasElement {
  if (!options.resize) {
    return canvas
  }

  let width = canvas.width
  let height = canvas.height

  if (options.resize.keepAspectRatio) {
    const aspectRatio = width / height
    if (options.resize.width) {
      width = options.resize.width
      height = Math.round(width / aspectRatio)
    } else if (options.resize.height) {
      height = options.resize.height
      width = Math.round(height * aspectRatio)
    }
  } else {
    width = options.resize.width || width
    height = options.resize.height || height
  }

  if (width === canvas.width && height === canvas.height) {
    return canvas
  }

  const resized = document.createElement('canvas')
  resized.width = width
  resized.height = height
  const ctx = resized.getContext('2d')
  if (!ctx) {
    throw new Error('Failed to get canvas context')
  }
  if (options.colorSpace === 'srgb') {
    ctx.imageSmoothingEnabled = true
    ctx.imageSmoothingQuality = 'high'
  }
  ctx.drawImage(canvas, 0, 0, width, height)
  return resized
}

async function encodeFromCanvas(
  canvas: HTMLCanvasElement,
  options: ConversionOptions,
  onProgress?: (progress: number) => void
): Promise<Blob> {
  switch (options.format) {
    case 'bmp':
      return encodeBmp(canvas)
    case 'tiff':
      return encodeTiff(canvas)
    case 'pdf':
      return encodePdf(canvas)
    case 'gif':
      return convertCanvasToGif(canvas, onProgress)
    case 'mp4':
    case 'avi':
      throw new Error('Only GIF inputs can be converted to video for now.')
    default: {
      const mimeType = getMimeType(options.format)
      const quality = options.quality / 100
      return canvasToBlob(canvas, mimeType, quality)
    }
  }
}

function drawImageToCanvas(
  image: HTMLImageElement,
  options: ConversionOptions
): HTMLCanvasElement {
  const canvas = document.createElement('canvas')
  canvas.width = image.width
  canvas.height = image.height
  const ctx = canvas.getContext('2d')
  if (!ctx) {
    throw new Error('Failed to get canvas context')
  }
  if (options.colorSpace === 'srgb') {
    ctx.imageSmoothingEnabled = true
    ctx.imageSmoothingQuality = 'high'
  }
  ctx.drawImage(image, 0, 0)
  return canvas
}

async function renderPdfToCanvas(file: File): Promise<HTMLCanvasElement> {
  await ensurePdfWorker()
  const pdfjs = await getPdfjs()
  const data = new Uint8Array(await file.arrayBuffer())
  const pdf = await pdfjs.getDocument({ data }).promise
  const page = await pdf.getPage(1)
  const viewport = page.getViewport({ scale: 1 })
  const canvas = document.createElement('canvas')
  canvas.width = Math.ceil(viewport.width)
  canvas.height = Math.ceil(viewport.height)
  const ctx = canvas.getContext('2d')
  if (!ctx) {
    throw new Error('Failed to get canvas context')
  }
  await page.render({ canvasContext: ctx, viewport, canvas }).promise
  return canvas
}

async function renderTiffToCanvas(file: File): Promise<HTMLCanvasElement> {
  const UTIF = await loadUtif()
  const buffer = await file.arrayBuffer()
  const ifds = UTIF.decode(buffer)
  if (!ifds.length) {
    throw new Error('Failed to decode TIFF image')
  }
  UTIF.decodeImage(buffer, ifds[0])
  const rgba = UTIF.toRGBA8(ifds[0])
  const width = ifds[0].width
  const height = ifds[0].height
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  if (!ctx) {
    throw new Error('Failed to get canvas context')
  }
  const imageData = ctx.createImageData(width, height)
  imageData.data.set(rgba)
  ctx.putImageData(imageData, 0, 0)
  return canvas
}

async function encodeBmp(canvas: HTMLCanvasElement): Promise<Blob> {
  const bmp = await loadBmp()
  const ctx = canvas.getContext('2d')
  if (!ctx) {
    throw new Error('Failed to get canvas context')
  }
  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
  const encoded = bmp.encode({
    data: imageData.data as unknown as Buffer,
    width: canvas.width,
    height: canvas.height,
  })
  return new Blob([new Uint8Array(encoded.data)], { type: 'image/bmp' })
}

async function encodeTiff(canvas: HTMLCanvasElement): Promise<Blob> {
  const UTIF = await loadUtif()
  const ctx = canvas.getContext('2d')
  if (!ctx) {
    throw new Error('Failed to get canvas context')
  }
  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
  const rgba = new Uint8Array(imageData.data)
  const tiffBuffer = UTIF.encodeImage(rgba, canvas.width, canvas.height)
  return new Blob([tiffBuffer], { type: 'image/tiff' })
}

async function encodePdf(canvas: HTMLCanvasElement): Promise<Blob> {
  const { PDFDocument } = await loadPdfLib()
  const pngBlob = await canvasToBlob(canvas, 'image/png', 1)
  const pngBytes = await pngBlob.arrayBuffer()
  const pdfDoc = await PDFDocument.create()
  const pngImage = await pdfDoc.embedPng(pngBytes)
  const page = pdfDoc.addPage([pngImage.width, pngImage.height])
  page.drawImage(pngImage, {
    x: 0,
    y: 0,
    width: pngImage.width,
    height: pngImage.height,
  })
  const pdfBytes = await pdfDoc.save()
  const pdfBuffer = Uint8Array.from(pdfBytes)
  return new Blob([pdfBuffer], { type: 'application/pdf' })
}

async function convertCanvasToGif(
  canvas: HTMLCanvasElement,
  onProgress?: (progress: number) => void
): Promise<Blob> {
  const pngBlob = await canvasToBlob(canvas, 'image/png', 1)
  return convertWithFfmpeg(pngBlob, 'input.png', 'output.gif', [
    '-loop',
    '1',
    '-i',
    'input.png',
    '-t',
    '1',
    '-vf',
    'fps=15,scale=iw:ih:flags=lanczos',
    '-loop',
    '0',
    'output.gif',
  ], 'image/gif', onProgress)
}

async function convertGifToVideo(
  file: File,
  targetFormat: 'mp4' | 'avi',
  options: ConversionOptions,
  onProgress?: (progress: number) => void
): Promise<Blob> {
  const inputName = 'input.gif'
  const outputName = targetFormat === 'mp4' ? 'output.mp4' : 'output.avi'
  const scaleFilter = buildScaleFilter(options)
  const args =
    targetFormat === 'mp4'
      ? [
          '-i',
          inputName,
          '-vf',
          `${scaleFilter},format=yuv420p`,
          '-movflags',
          'faststart',
          outputName,
        ]
      : [
          '-i',
          inputName,
          '-vf',
          scaleFilter,
          '-c:v',
          'mpeg4',
          '-q:v',
          `${mapQualityToMpegQ(options.quality)}`,
          outputName,
        ]

  return convertWithFfmpeg(file, inputName, outputName, args, targetFormat === 'mp4' ? 'video/mp4' : 'video/x-msvideo', onProgress)
}

async function convertVideoToGif(
  file: File,
  options: ConversionOptions,
  onProgress?: (progress: number) => void
): Promise<Blob> {
  const inputName = 'input-video'
  const inputExt = getVideoExtension(file)
  const inputFile = `${inputName}.${inputExt}`
  const scaleFilter = buildScaleFilter(options)
  return convertWithFfmpeg(file, inputFile, 'output.gif', [
    '-i',
    inputFile,
    '-vf',
    `fps=15,${scaleFilter}`,
    '-loop',
    '0',
    'output.gif',
  ], 'image/gif', onProgress)
}

function buildScaleFilter(options: ConversionOptions): string {
  if (!options.resize || (!options.resize.width && !options.resize.height)) {
    return 'scale=iw:ih:flags=lanczos'
  }
  if (options.resize.keepAspectRatio) {
    if (options.resize.width) {
      return `scale=${options.resize.width}:-2:flags=lanczos`
    }
    if (options.resize.height) {
      return `scale=-2:${options.resize.height}:flags=lanczos`
    }
  }
  const width = options.resize.width ?? 'iw'
  const height = options.resize.height ?? 'ih'
  return `scale=${width}:${height}:flags=lanczos`
}

async function convertWithFfmpeg(
  input: Blob,
  inputName: string,
  outputName: string,
  args: string[],
  outputType: string,
  onProgress?: (progress: number) => void
): Promise<Blob> {
  const { fetchFile } = await loadFfmpegHelpers()
  const ffmpeg = await getFFmpeg()
  const progressHandler = ({ progress }: { progress: number }) => {
    if (onProgress) {
      onProgress(60 + Math.round(progress * 30))
    }
  }
  ffmpeg.on('progress', progressHandler)
  try {
    await ffmpeg.writeFile(inputName, await fetchFile(input))
    await ffmpeg.exec(args)
    const data = await ffmpeg.readFile(outputName)
    const output =
      data instanceof Uint8Array ? Uint8Array.from(data) : new TextEncoder().encode(String(data))
    return new Blob([output], { type: outputType })
  } finally {
    ffmpeg.off('progress', progressHandler)
    try {
      await ffmpeg.deleteFile(inputName)
      await ffmpeg.deleteFile(outputName)
    } catch {
      // Ignore cleanup errors
    }
  }
}

function mapQualityToMpegQ(quality: number): number {
  const clamped = Math.min(100, Math.max(1, quality))
  return Math.max(2, Math.round(31 - (clamped / 100) * 29))
}

function getVideoExtension(file: File): 'mp4' | 'avi' {
  const type = file.type.toLowerCase()
  if (type === 'video/x-msvideo') {
    return 'avi'
  }
  return 'mp4'
}

function loadImage(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = reject
    img.src = URL.createObjectURL(file)
  })
}

function loadImageFromBlob(blob: Blob): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = reject
    img.src = URL.createObjectURL(blob)
  })
}

function isHeicOrHeif(file: File): boolean {
  const type = file.type.toLowerCase()
  if (
    type === 'image/heic' ||
    type === 'image/heif' ||
    type === 'image/heic-sequence' ||
    type === 'image/heif-sequence'
  ) {
    return true
  }
  const name = file.name.toLowerCase()
  return name.endsWith('.heic') || name.endsWith('.heif')
}

function isGifFile(file: File): boolean {
  const type = file.type.toLowerCase()
  if (type === 'image/gif') {
    return true
  }
  return file.name.toLowerCase().endsWith('.gif')
}

function isVideoFile(file: File): boolean {
  const type = file.type.toLowerCase()
  if (type === 'video/mp4' || type === 'video/x-msvideo') {
    return true
  }
  const name = file.name.toLowerCase()
  return name.endsWith('.mp4') || name.endsWith('.avi')
}

function isPdfFile(file: File): boolean {
  if (file.type.toLowerCase() === 'application/pdf') {
    return true
  }
  return file.name.toLowerCase().endsWith('.pdf')
}

function isTiffFile(file: File): boolean {
  if (file.type.toLowerCase() === 'image/tiff') {
    return true
  }
  const name = file.name.toLowerCase()
  return name.endsWith('.tif') || name.endsWith('.tiff')
}

async function decodeHeic(file: File, targetFormat: ConversionOptions['format']): Promise<Blob> {
  const heic2any = await loadHeic2Any()
  const preferJpeg = targetFormat === 'jpg'
  const toType = preferJpeg ? 'image/jpeg' : 'image/png'
  const result = await heic2any({
    blob: file,
    toType,
    quality: preferJpeg ? 0.95 : undefined,
  })
  const output = Array.isArray(result) ? result[0] : result
  if (!(output instanceof Blob)) {
    throw new Error('Failed to decode HEIC/HEIF image')
  }
  return output
}

function canvasToBlob(
  canvas: HTMLCanvasElement,
  type: string,
  quality: number
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) {
          resolve(blob)
        } else {
          reject(new Error('Failed to convert canvas to blob'))
        }
      },
      type,
      quality
    )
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
    case 'avif':
      return 'image/avif'
    default:
      throw new Error(`Unsupported format: ${format}`)
  }
}

// Web Worker for background processing
export function createConversionWorker() {
  const workerCode = `
    importScripts('https://unpkg.com/comlink/dist/umd/comlink.js');
    
    class ConversionWorker {
      async convertImage(fileData, options, onProgress) {
        // This would contain the actual conversion logic
        // For now, we'll simulate the conversion
        return new Promise((resolve) => {
          let progress = 0;
          const interval = setInterval(() => {
            progress += 10;
            onProgress(progress);
            if (progress >= 100) {
              clearInterval(interval);
              resolve({
                id: Math.random().toString(36).substr(2, 9),
                originalSize: fileData.size,
                convertedSize: fileData.size * 0.8, // Simulate compression
                duration: 1000,
                success: true
              });
            }
          }, 100);
        });
      }
    }
    
    Comlink.expose(new ConversionWorker());
  `

  const blob = new Blob([workerCode], { type: 'application/javascript' })
  return new Worker(URL.createObjectURL(blob))
}
