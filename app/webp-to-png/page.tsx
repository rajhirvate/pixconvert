import { Metadata } from 'next'
import { ConverterPage } from '@/components/converter-page'
import { ConverterPageSchemas } from '@/components/converter-page-schemas'
import { TOOLS } from '@/lib/config'

export const metadata: Metadata = {
  title: 'WEBP to PNG Converter (Lossless, Browser-based)',
  description: 'Convert WEBP images to PNG format instantly in your browser. Preserve quality and transparency. No uploads, completely private, 100% free.',
  keywords: [
    'webp to png',
    'image converter',
    'png converter',
    'webp converter',
    'browser converter',
    'free converter',
    'privacy',
    'no upload',
  ],
  openGraph: {
    title: 'WEBP to PNG Converter (Lossless, Browser-based)',
    description: 'Convert WEBP images to PNG format instantly in your browser. Preserve quality and transparency.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'WEBP to PNG Converter (Lossless, Browser-based)',
    description: 'Convert WEBP images to PNG format instantly in your browser. Preserve quality and transparency.',
  },
  alternates: {
    canonical: 'https://pixconvert.com/webp-to-png',
  },
}

const tool = TOOLS.find(t => t.id === 'webp-to-png')!

export default function WEBPToPNGPage() {
  const faqData = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'How do I convert WEBP to PNG?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Upload your WEBP images and click Convert. The conversion happens instantly in your browser with no upload required.',
        },
      },
      {
        '@type': 'Question',
        name: 'Will transparency be preserved?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes, PNG supports transparency. Your transparent WEBP images will keep their alpha channel after conversion.',
        },
      },
      {
        '@type': 'Question',
        name: 'Why convert WEBP to PNG?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'PNG offers broad compatibility and lossless quality, which is helpful when editing or sharing images in tools that do not support WEBP.',
        },
      },
      {
        '@type': 'Question',
        name: 'Is WEBP to PNG conversion free?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes, our WEBP to PNG converter is completely free to use with no hidden costs or limitations.',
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
          <h2 className="mb-8 text-3xl font-bold text-center">How to Convert WEBP to PNG</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground text-xl font-bold">
                1
              </div>
              <h3 className="mb-2 text-xl font-semibold">Upload WEBP Images</h3>
              <p className="text-muted-foreground">
                Drag and drop your WEBP files or click to select them. You can upload up to 20 files at once.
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
          <h2 className="mb-8 text-3xl font-bold text-center">WEBP vs PNG: Which Should You Choose?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rounded-lg border p-6">
              <h3 className="mb-4 text-xl font-semibold text-blue-600">WEBP Format</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Smaller file sizes</li>
                <li>• Supports transparency</li>
                <li>• Modern browser support</li>
                <li>• Great for web delivery</li>
                <li>• Not supported by some tools</li>
              </ul>
            </div>
            <div className="rounded-lg border p-6">
              <h3 className="mb-4 text-xl font-semibold text-green-600">PNG Format</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Lossless quality</li>
                <li>• Universal compatibility</li>
                <li>• Supports transparency</li>
                <li>• Larger file sizes</li>
                <li>• Ideal for editing</li>
              </ul>
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div className="mt-16 max-w-4xl mx-auto">
          <h2 className="mb-8 text-3xl font-bold text-center">Frequently Asked Questions</h2>
          <div className="space-y-6">
            <div className="rounded-lg border p-6">
              <h3 className="mb-2 text-lg font-semibold">How do I convert WEBP to PNG?</h3>
              <p className="text-muted-foreground">
                Upload your WEBP images and click Convert. The conversion happens instantly in your browser with no upload required.
              </p>
            </div>
            <div className="rounded-lg border p-6">
              <h3 className="mb-2 text-lg font-semibold">Will transparency be preserved?</h3>
              <p className="text-muted-foreground">
                Yes, PNG supports transparency, so your converted files will keep their alpha channel.
              </p>
            </div>
            <div className="rounded-lg border p-6">
              <h3 className="mb-2 text-lg font-semibold">Why convert WEBP to PNG?</h3>
              <p className="text-muted-foreground">
                PNG is widely supported by editors and platforms, which makes it a reliable format for sharing or editing.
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
                Convert PNG images to WEBP format for smaller file sizes and modern web performance.
              </p>
            </a>
            <a
              href="/webp-to-jpg"
              className="block rounded-lg border p-6 hover:shadow-md transition-shadow"
            >
              <h3 className="mb-2 text-lg font-semibold">WEBP to JPG Converter</h3>
              <p className="text-muted-foreground">
                Convert WEBP images to JPG format for broader compatibility.
              </p>
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
