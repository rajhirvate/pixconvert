import { convertImage } from '../../lib/convert'

// Mock File and Image objects for testing
const createMockFile = (name: string, type: string, content: string = 'test'): File => {
  const blob = new Blob([content], { type })
  return new File([blob], name, { type })
}

// Mock HTMLImageElement
const createMockImage = (width: number = 100, height: number = 100): HTMLImageElement => {
  const img = new Image()
  Object.defineProperty(img, 'width', { value: width })
  Object.defineProperty(img, 'height', { value: height })
  return img
}

// Mock canvas context
const mockCanvasContext = {
  drawImage: jest.fn(),
  imageSmoothingEnabled: true,
  imageSmoothingQuality: 'high' as CanvasImageSmoothingQuality,
}

// Mock canvas
const mockCanvas = {
  width: 100,
  height: 100,
  getContext: jest.fn(() => mockCanvasContext),
  toBlob: jest.fn((callback) => {
    const blob = new Blob(['converted'], { type: 'image/png' })
    callback(blob)
  }),
}

// Mock document.createElement
Object.defineProperty(document, 'createElement', {
  value: jest.fn((tagName: string) => {
    if (tagName === 'canvas') {
      return mockCanvas
    }
    if (tagName === 'img') {
      return createMockImage()
    }
    return {}
  }),
})

// Mock URL.createObjectURL
Object.defineProperty(window.URL, 'createObjectURL', {
  value: jest.fn(() => 'mock-url'),
})

Object.defineProperty(window.URL, 'revokeObjectURL', {
  value: jest.fn(),
})

describe('convertImage', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  test('should convert JPG to PNG successfully', async () => {
    const mockFile = createMockFile('test.jpg', 'image/jpeg')
    const options = {
      format: 'png' as const,
      quality: 95,
      stripMetadata: true,
      colorSpace: 'srgb' as const,
    }

    const result = await convertImage(mockFile, options)

    expect(result.success).toBe(true)
    expect(result.originalFile).toBe(mockFile)
    expect(result.convertedBlob).toBeInstanceOf(Blob)
    expect(result.duration).toBeGreaterThan(0)
  })

  test('should handle resizing options', async () => {
    const mockFile = createMockFile('test.jpg', 'image/jpeg')
    const options = {
      format: 'png' as const,
      quality: 95,
      resize: {
        width: 200,
        keepAspectRatio: true,
      },
      stripMetadata: true,
      colorSpace: 'srgb' as const,
    }

    const result = await convertImage(mockFile, options)

    expect(result.success).toBe(true)
    expect(mockCanvas.width).toBe(200)
    expect(mockCanvas.height).toBe(200) // Should maintain aspect ratio
  })

  test('should handle quality settings', async () => {
    const mockFile = createMockFile('test.jpg', 'image/jpeg')
    const options = {
      format: 'webp' as const,
      quality: 80,
      stripMetadata: true,
      colorSpace: 'srgb' as const,
    }

    const result = await convertImage(mockFile, options)

    expect(result.success).toBe(true)
    expect(mockCanvas.toBlob).toHaveBeenCalledWith(
      expect.any(Function),
      'image/webp',
      0.8
    )
  })

  test('should handle errors gracefully', async () => {
    const mockFile = createMockFile('test.jpg', 'image/jpeg')
    const options = {
      format: 'png' as const,
      quality: 95,
      stripMetadata: true,
      colorSpace: 'srgb' as const,
    }

    // Mock canvas.getContext to return null (simulate error)
    mockCanvas.getContext.mockReturnValueOnce(null)

    const result = await convertImage(mockFile, options)

    expect(result.success).toBe(false)
    expect(result.error).toBeDefined()
  })

  test('should handle progress callbacks', async () => {
    const mockFile = createMockFile('test.jpg', 'image/jpeg')
    const options = {
      format: 'png' as const,
      quality: 95,
      stripMetadata: true,
      colorSpace: 'srgb' as const,
    }

    const progressCallback = jest.fn()

    const result = await convertImage(mockFile, options, progressCallback)

    expect(result.success).toBe(true)
    expect(progressCallback).toHaveBeenCalledWith(100)
  })

  test('should validate file types', async () => {
    const mockFile = createMockFile('test.txt', 'text/plain')
    const options = {
      format: 'png' as const,
      quality: 95,
      stripMetadata: true,
      colorSpace: 'srgb' as const,
    }

    const result = await convertImage(mockFile, options)

    expect(result.success).toBe(false)
    expect(result.error).toBeDefined()
  })
})

describe('getMimeType', () => {
  // This would test the internal getMimeType function
  // Since it's not exported, we test it indirectly through convertImage
  test('should handle different output formats', async () => {
    const mockFile = createMockFile('test.jpg', 'image/jpeg')

    const formats = ['jpg', 'png', 'webp'] as const
    const mimeTypes = ['image/jpeg', 'image/png', 'image/webp']

    for (let i = 0; i < formats.length; i++) {
      const options = {
        format: formats[i],
        quality: 95,
        stripMetadata: true,
        colorSpace: 'srgb' as const,
      }

      const result = await convertImage(mockFile, options)
      expect(result.success).toBe(true)
    }
  })
})
