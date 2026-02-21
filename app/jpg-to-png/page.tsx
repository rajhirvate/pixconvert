import { Metadata } from 'next'
import { ConverterPage } from '@/components/converter-page'
import { ConverterPageSchemas } from '@/components/converter-page-schemas'
import { TOOLS } from '@/lib/config'
import { faqSchema, toJsonLd } from '@/lib/schema'

export const metadata: Metadata = {
  title: 'JPG to PNG Converter (Instant, Browser-based)',
  description: 'Convert JPG images to PNG format instantly in your browser. No uploads, completely private, 100% free. Supports batch conversion and quality control.',
  keywords: [
    'jpg to png',
    'jpeg to png',
    'image converter',
    'browser converter',
    'free converter',
    'privacy',
    'no upload',
    'batch convert',
  ],
  openGraph: {
    title: 'JPG to PNG Converter (Instant, Browser-based)',
    description: 'Convert JPG images to PNG format instantly in your browser. No uploads, completely private, 100% free.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'JPG to PNG Converter (Instant, Browser-based)',
    description: 'Convert JPG images to PNG format instantly in your browser. No uploads, completely private, 100% free.',
  },
  alternates: {
    canonical: 'https://pixconvert.com/jpg-to-png',
  },
}

const tool = TOOLS.find(t => t.id === 'jpg-to-png')!

export default function JPGToPNGPage() {
  const faqItems = [
    {
      question: 'How do I convert JPG to PNG?',
      answer:
        'Upload your JPG images, adjust quality settings if needed, and click Convert. The conversion happens instantly in your browser with no upload required.',
    },
    {
      question: 'Is JPG to PNG conversion free?',
      answer:
        'Yes, our JPG to PNG converter is completely free to use with no hidden costs or limitations.',
    },
    {
      question: 'Will my images be uploaded to your servers?',
      answer:
        'No, all conversion happens in your browser. Your images never leave your device, ensuring complete privacy.',
    },
    {
      question: 'What is the difference between JPG and PNG?',
      answer:
        'JPG uses lossy compression and supports millions of colors, while PNG uses lossless compression and supports transparency. PNG files are typically larger but maintain perfect quality.',
    },
    {
      question: 'Can I convert multiple JPG files at once?',
      answer:
        'Yes, you can upload and convert multiple JPG files simultaneously. The batch conversion feature saves time when processing many images.',
    },
  ]

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(faqSchema(faqItems)) }}
      />
      <ConverterPageSchemas tool={tool} />
      <div className="container mx-auto px-4 py-8">
        <ConverterPage tool={tool} />
        
        {/* How-to Section */}
        <div className="mt-16 max-w-4xl mx-auto">
          <h2 className="mb-8 text-3xl font-bold text-center">How to Convert JPG to PNG</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground text-xl font-bold">
                1
              </div>
              <h3 className="mb-2 text-xl font-semibold">Upload Images</h3>
              <p className="text-muted-foreground">
                Drag and drop your JPG files or click to select them. You can upload up to 20 files at once.
              </p>
            </div>
            <div className="text-center">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground text-xl font-bold">
                2
              </div>
              <h3 className="mb-2 text-xl font-semibold">Choose Settings</h3>
              <p className="text-muted-foreground">
                Adjust quality, resize dimensions, and choose whether to remove metadata from your images.
              </p>
            </div>
            <div className="text-center">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground text-xl font-bold">
                3
              </div>
              <h3 className="mb-2 text-xl font-semibold">Download Results</h3>
              <p className="text-muted-foreground">
                Click Convert to process your images, then download individual files or all at once as a ZIP.
              </p>
            </div>
          </div>
        </div>

        {/* Format Comparison */}
        <div className="mt-16 max-w-4xl mx-auto">
          <h2 className="mb-8 text-3xl font-bold text-center">JPG vs PNG: Which Should You Choose?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rounded-lg border p-6">
              <h3 className="mb-4 text-xl font-semibold text-blue-600">JPG Format</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Lossy compression for smaller file sizes</li>
                <li>• Perfect for photographs and complex images</li>
                <li>• Supports millions of colors</li>
                <li>• No transparency support</li>
                <li>• Widely supported across all platforms</li>
              </ul>
            </div>
            <div className="rounded-lg border p-6">
              <h3 className="mb-4 text-xl font-semibold text-green-600">PNG Format</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Lossless compression for perfect quality</li>
                <li>• Ideal for graphics, logos, and images with text</li>
                <li>• Supports transparency (alpha channel)</li>
                <li>• Larger file sizes than JPG</li>
                <li>• Great for images that need editing</li>
              </ul>
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div className="mt-16 max-w-4xl mx-auto">
          <h2 className="mb-8 text-3xl font-bold text-center">Frequently Asked Questions</h2>
          <div className="space-y-6">
            <div className="rounded-lg border p-6">
              <h3 className="mb-2 text-lg font-semibold">How do I convert JPG to PNG?</h3>
              <p className="text-muted-foreground">
                Upload your JPG images, adjust quality settings if needed, and click Convert. The conversion happens instantly in your browser with no upload required.
              </p>
            </div>
            <div className="rounded-lg border p-6">
              <h3 className="mb-2 text-lg font-semibold">Is JPG to PNG conversion free?</h3>
              <p className="text-muted-foreground">
                Yes, our JPG to PNG converter is completely free to use with no hidden costs or limitations.
              </p>
            </div>
            <div className="rounded-lg border p-6">
              <h3 className="mb-2 text-lg font-semibold">Will my images be uploaded to your servers?</h3>
              <p className="text-muted-foreground">
                No, all conversion happens in your browser. Your images never leave your device, ensuring complete privacy.
              </p>
            </div>
            <div className="rounded-lg border p-6">
              <h3 className="mb-2 text-lg font-semibold">What is the difference between JPG and PNG?</h3>
              <p className="text-muted-foreground">
                JPG uses lossy compression and supports millions of colors, while PNG uses lossless compression and supports transparency. PNG files are typically larger but maintain perfect quality.
              </p>
            </div>
          </div>
        </div>

        {/* Related Tools */}
        <div className="mt-16 max-w-4xl mx-auto">
          <h2 className="mb-8 text-3xl font-bold text-center">Related Tools</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <a
              href="/png-to-webp"
              className="block rounded-lg border p-6 hover:shadow-md transition-shadow"
            >
              <h3 className="mb-2 text-lg font-semibold">PNG to WEBP Converter</h3>
              <p className="text-muted-foreground">
                Convert PNG images to WEBP format for smaller file sizes and better web performance.
              </p>
            </a>
            <a
              href="/jpg-to-webp"
              className="block rounded-lg border p-6 hover:shadow-md transition-shadow"
            >
              <h3 className="mb-2 text-lg font-semibold">JPG to WEBP Converter</h3>
              <p className="text-muted-foreground">
                Convert JPG images to WEBP format for modern web optimization and smaller file sizes.
              </p>
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
