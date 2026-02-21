import { Metadata } from 'next'
import { ConverterPage } from '@/components/converter-page'
import { ConverterPageSchemas } from '@/components/converter-page-schemas'
import { TOOLS } from '@/lib/config'

export const metadata: Metadata = {
  title: 'BMP to PNG Converter (Lossless, Browser-based)',
  description: 'Convert BMP images to PNG format instantly in your browser. Preserve quality while improving compatibility. No uploads, completely private, 100% free.',
  keywords: [
    'bmp to png',
    'image converter',
    'png converter',
    'bmp converter',
    'browser converter',
    'free converter',
    'privacy',
    'no upload',
  ],
  openGraph: {
    title: 'BMP to PNG Converter (Lossless, Browser-based)',
    description: 'Convert BMP images to PNG format instantly in your browser. Preserve quality while improving compatibility.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BMP to PNG Converter (Lossless, Browser-based)',
    description: 'Convert BMP images to PNG format instantly in your browser. Preserve quality while improving compatibility.',
  },
  alternates: {
    canonical: 'https://pixconvert.com/bmp-to-png',
  },
}

const tool = TOOLS.find(t => t.id === 'bmp-to-png')!

export default function BMPToPNGPage() {
  const faqData = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'How do I convert BMP to PNG?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Upload your BMP images and click Convert. The conversion happens instantly in your browser with no upload required.',
        },
      },
      {
        '@type': 'Question',
        name: 'Why convert BMP to PNG?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'PNG is more widely supported and typically offers smaller file sizes with lossless quality.',
        },
      },
      {
        '@type': 'Question',
        name: 'Will quality be preserved?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes, PNG is lossless, so your images keep their original quality during conversion.',
        },
      },
      {
        '@type': 'Question',
        name: 'Is BMP to PNG conversion free?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes, our BMP to PNG converter is completely free to use with no hidden costs or limitations.',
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
          <h2 className="mb-8 text-3xl font-bold text-center">How to Convert BMP to PNG</h2>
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
              <h3 className="mb-2 text-xl font-semibold">Adjust Settings</h3>
              <p className="text-muted-foreground">
                Choose resize options or metadata removal if needed before converting.
              </p>
            </div>
            <div className="text-center">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground text-xl font-bold">
                3
              </div>
              <h3 className="mb-2 text-xl font-semibold">Download PNG Files</h3>
              <p className="text-muted-foreground">
                Click Convert to process your images, then download individual files or all at once as a ZIP.
              </p>
            </div>
          </div>
        </div>

        {/* Format Comparison */}
        <div className="mt-16 max-w-4xl mx-auto">
          <h2 className="mb-8 text-3xl font-bold text-center">BMP vs PNG: Which Should You Choose?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rounded-lg border p-6">
              <h3 className="mb-4 text-xl font-semibold text-blue-600">BMP Format</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Uncompressed images</li>
                <li>• Large file sizes</li>
                <li>• Simple format</li>
                <li>• Limited metadata</li>
                <li>• Broad OS support</li>
              </ul>
            </div>
            <div className="rounded-lg border p-6">
              <h3 className="mb-4 text-xl font-semibold text-green-600">PNG Format</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Lossless compression</li>
                <li>• Smaller file sizes</li>
                <li>• Supports transparency</li>
                <li>• Great for editing</li>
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
              <h3 className="mb-2 text-lg font-semibold">How do I convert BMP to PNG?</h3>
              <p className="text-muted-foreground">
                Upload your BMP images and click Convert. The conversion happens instantly in your browser with no upload required.
              </p>
            </div>
            <div className="rounded-lg border p-6">
              <h3 className="mb-2 text-lg font-semibold">Why convert BMP to PNG?</h3>
              <p className="text-muted-foreground">
                PNG offers lossless compression and better compatibility for sharing and editing.
              </p>
            </div>
            <div className="rounded-lg border p-6">
              <h3 className="mb-2 text-lg font-semibold">Will quality be preserved?</h3>
              <p className="text-muted-foreground">
                Yes, PNG is lossless so your images retain their original quality during conversion.
              </p>
            </div>
          </div>
        </div>

        {/* Related Tools */}
        <div className="mt-16 max-w-4xl mx-auto">
          <h2 className="mb-8 text-3xl font-bold text-center">Related Tools</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <a
              href="/bmp-to-jpg"
              className="block rounded-lg border p-6 hover:shadow-md transition-shadow"
            >
              <h3 className="mb-2 text-lg font-semibold">BMP to JPG Converter</h3>
              <p className="text-muted-foreground">
                Convert BMP images to JPG format for smaller file sizes.
              </p>
            </a>
            <a
              href="/png-to-webp"
              className="block rounded-lg border p-6 hover:shadow-md transition-shadow"
            >
              <h3 className="mb-2 text-lg font-semibold">PNG to WEBP Converter</h3>
              <p className="text-muted-foreground">
                Convert PNG images to WEBP format for smaller file sizes and faster loading.
              </p>
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
