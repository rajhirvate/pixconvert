import { Metadata } from 'next'
import { ConverterPage } from '@/components/converter-page'
import { ConverterPageSchemas } from '@/components/converter-page-schemas'
import { TOOLS } from '@/lib/config'

export const metadata: Metadata = {
  title: 'BMP to JPG Converter (Smaller Files, Browser-based)',
  description: 'Convert BMP images to JPG format instantly in your browser. Reduce file sizes for easier sharing. No uploads, completely private, 100% free.',
  keywords: [
    'bmp to jpg',
    'bmp to jpeg',
    'image converter',
    'jpg converter',
    'bmp converter',
    'browser converter',
    'free converter',
    'privacy',
    'no upload',
  ],
  openGraph: {
    title: 'BMP to JPG Converter (Smaller Files, Browser-based)',
    description: 'Convert BMP images to JPG format instantly in your browser. Reduce file sizes for easier sharing.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BMP to JPG Converter (Smaller Files, Browser-based)',
    description: 'Convert BMP images to JPG format instantly in your browser. Reduce file sizes for easier sharing.',
  },
  alternates: {
    canonical: 'https://pixconvert.com/bmp-to-jpg',
  },
}

const tool = TOOLS.find(t => t.id === 'bmp-to-jpg')!

export default function BMPToJPGPage() {
  const faqData = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'How do I convert BMP to JPG?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Upload your BMP images, choose a quality level, and click Convert. The conversion happens instantly in your browser with no upload required.',
        },
      },
      {
        '@type': 'Question',
        name: 'Why convert BMP to JPG?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'JPG offers much smaller file sizes, which makes images easier to share and use on websites.',
        },
      },
      {
        '@type': 'Question',
        name: 'Will quality be reduced?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'JPG uses lossy compression, so lowering the quality setting reduces file size at the cost of some detail.',
        },
      },
      {
        '@type': 'Question',
        name: 'Is BMP to JPG conversion free?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes, our BMP to JPG converter is completely free to use with no hidden costs or limitations.',
        },
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqData),
        }}
      />
      <ConverterPageSchemas tool={tool} />
      <div className="container mx-auto px-4 py-8">
        <ConverterPage tool={tool} />
        
        {/* How-to Section */}
        <div className="mt-16 max-w-4xl mx-auto">
          <h2 className="mb-8 text-3xl font-bold text-center">How to Convert BMP to JPG</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground text-xl font-bold">
                1
              </div>
              <h3 className="mb-2 text-xl font-semibold">Upload BMP Images</h3>
              <p className="text-muted-foreground">
                Drag and drop your BMP files or click to select them. You can upload up to 20 files at once.
              </p>
            </div>
            <div className="text-center">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground text-xl font-bold">
                2
              </div>
              <h3 className="mb-2 text-xl font-semibold">Choose Quality</h3>
              <p className="text-muted-foreground">
                Adjust the quality slider to balance file size and image clarity.
              </p>
            </div>
            <div className="text-center">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground text-xl font-bold">
                3
              </div>
              <h3 className="mb-2 text-xl font-semibold">Download JPG Files</h3>
              <p className="text-muted-foreground">
                Click Convert to process your images, then download individual files or all at once as a ZIP.
              </p>
            </div>
          </div>
        </div>

        {/* Format Comparison */}
        <div className="mt-16 max-w-4xl mx-auto">
          <h2 className="mb-8 text-3xl font-bold text-center">BMP vs JPG: Which Should You Choose?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rounded-lg border p-6">
              <h3 className="mb-4 text-xl font-semibold text-blue-600">BMP Format</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Uncompressed images</li>
                <li>• Large file sizes</li>
                <li>• Simple format</li>
                <li>• Good for raw data</li>
                <li>• Broad OS support</li>
              </ul>
            </div>
            <div className="rounded-lg border p-6">
              <h3 className="mb-4 text-xl font-semibold text-green-600">JPG Format</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Much smaller file sizes</li>
                <li>• Great for photos</li>
                <li>• Adjustable quality</li>
                <li>• No transparency</li>
                <li>• Universal compatibility</li>
              </ul>
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div className="mt-16 max-w-4xl mx-auto">
          <h2 className="mb-8 text-3xl font-bold text-center">Frequently Asked Questions</h2>
          <div className="space-y-6">
            <div className="rounded-lg border p-6">
              <h3 className="mb-2 text-lg font-semibold">How do I convert BMP to JPG?</h3>
              <p className="text-muted-foreground">
                Upload your BMP images, choose a quality level, and click Convert. The conversion happens instantly in your browser with no upload required.
              </p>
            </div>
            <div className="rounded-lg border p-6">
              <h3 className="mb-2 text-lg font-semibold">Why convert BMP to JPG?</h3>
              <p className="text-muted-foreground">
                JPG files are much smaller than BMP, making them easier to share and faster to load.
              </p>
            </div>
            <div className="rounded-lg border p-6">
              <h3 className="mb-2 text-lg font-semibold">Will quality be reduced?</h3>
              <p className="text-muted-foreground">
                JPG uses lossy compression, so lowering the quality setting reduces file size at the cost of some detail.
              </p>
            </div>
          </div>
        </div>

        {/* Related Tools */}
        <div className="mt-16 max-w-4xl mx-auto">
          <h2 className="mb-8 text-3xl font-bold text-center">Related Tools</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <a
              href="/bmp-to-png"
              className="block rounded-lg border p-6 hover:shadow-md transition-shadow"
            >
              <h3 className="mb-2 text-lg font-semibold">BMP to PNG Converter</h3>
              <p className="text-muted-foreground">
                Convert BMP images to PNG format with lossless quality and transparency.
              </p>
            </a>
            <a
              href="/jpg-to-png"
              className="block rounded-lg border p-6 hover:shadow-md transition-shadow"
            >
              <h3 className="mb-2 text-lg font-semibold">JPG to PNG Converter</h3>
              <p className="text-muted-foreground">
                Convert JPG images to PNG format for lossless quality and transparency support.
              </p>
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
