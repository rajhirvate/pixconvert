import { Metadata } from 'next'
import { ConverterPage } from '@/components/converter-page'
import { ConverterPageSchemas } from '@/components/converter-page-schemas'
import { TOOLS } from '@/lib/config'

export const metadata: Metadata = {
  title: 'AVIF to PNG Converter (Lossless, Browser-based)',
  description: 'Convert AVIF images to PNG format instantly in your browser. Preserve quality and transparency. No uploads, completely private, 100% free.',
  keywords: [
    'avif to png',
    'image converter',
    'png converter',
    'avif converter',
    'browser converter',
    'free converter',
    'privacy',
    'no upload',
  ],
  openGraph: {
    title: 'AVIF to PNG Converter (Lossless, Browser-based)',
    description: 'Convert AVIF images to PNG format instantly in your browser. Preserve quality and transparency.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AVIF to PNG Converter (Lossless, Browser-based)',
    description: 'Convert AVIF images to PNG format instantly in your browser. Preserve quality and transparency.',
  },
  alternates: {
    canonical: 'https://pixconvert.com/avif-to-png',
  },
}

const tool = TOOLS.find(t => t.id === 'avif-to-png')!

export default function AVIFToPNGPage() {
  const faqData = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'How do I convert AVIF to PNG?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Upload your AVIF images and click Convert. The conversion happens instantly in your browser with no upload required.',
        },
      },
      {
        '@type': 'Question',
        name: 'Why convert AVIF to PNG?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'PNG is widely supported and easy to edit. It is a great choice when you need broad compatibility.',
        },
      },
      {
        '@type': 'Question',
        name: 'Will transparency be preserved?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes, PNG supports transparency. Your transparent AVIF images will keep their alpha channel after conversion.',
        },
      },
      {
        '@type': 'Question',
        name: 'Is AVIF to PNG conversion free?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes, our AVIF to PNG converter is completely free to use with no hidden costs or limitations.',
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
          <h2 className="mb-8 text-3xl font-bold text-center">How to Convert AVIF to PNG</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground text-xl font-bold">
                1
              </div>
              <h3 className="mb-2 text-xl font-semibold">Upload AVIF Images</h3>
              <p className="text-muted-foreground">
                Drag and drop your AVIF files or click to select them. You can upload up to 20 files at once.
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
          <h2 className="mb-8 text-3xl font-bold text-center">AVIF vs PNG: Which Should You Choose?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rounded-lg border p-6">
              <h3 className="mb-4 text-xl font-semibold text-blue-600">AVIF Format</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Very small file sizes</li>
                <li>• High quality compression</li>
                <li>• Supports transparency</li>
                <li>• Modern browser support</li>
                <li>• Limited in some editors</li>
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
              <h3 className="mb-2 text-lg font-semibold">How do I convert AVIF to PNG?</h3>
              <p className="text-muted-foreground">
                Upload your AVIF images and click Convert. The conversion happens instantly in your browser with no upload required.
              </p>
            </div>
            <div className="rounded-lg border p-6">
              <h3 className="mb-2 text-lg font-semibold">Why convert AVIF to PNG?</h3>
              <p className="text-muted-foreground">
                PNG is widely supported and easy to edit, which makes it a reliable format for sharing and compatibility.
              </p>
            </div>
            <div className="rounded-lg border p-6">
              <h3 className="mb-2 text-lg font-semibold">Will transparency be preserved?</h3>
              <p className="text-muted-foreground">
                Yes, PNG supports transparency so your images will retain their alpha channel after conversion.
              </p>
            </div>
          </div>
        </div>

        {/* Related Tools */}
        <div className="mt-16 max-w-4xl mx-auto">
          <h2 className="mb-8 text-3xl font-bold text-center">Related Tools</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <a
              href="/avif-to-webp"
              className="block rounded-lg border p-6 hover:shadow-md transition-shadow"
            >
              <h3 className="mb-2 text-lg font-semibold">AVIF to WEBP Converter</h3>
              <p className="text-muted-foreground">
                Convert AVIF images to WEBP format for modern web delivery and smaller file sizes.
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
