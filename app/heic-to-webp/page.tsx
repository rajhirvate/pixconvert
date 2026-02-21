import { Metadata } from 'next'
import { ConverterPage } from '@/components/converter-page'
import { ConverterPageSchemas } from '@/components/converter-page-schemas'
import { TOOLS } from '@/lib/config'

export const metadata: Metadata = {
  title: 'HEIC to WEBP Converter (Fast, Browser-based)',
  description: 'Convert HEIC images to WEBP format instantly in your browser. Optimize for modern web delivery. No uploads, completely private, 100% free.',
  keywords: [
    'heic to webp',
    'image converter',
    'webp converter',
    'heic converter',
    'browser converter',
    'free converter',
    'privacy',
    'no upload',
  ],
  openGraph: {
    title: 'HEIC to WEBP Converter (Fast, Browser-based)',
    description: 'Convert HEIC images to WEBP format instantly in your browser. Optimize for modern web delivery.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'HEIC to WEBP Converter (Fast, Browser-based)',
    description: 'Convert HEIC images to WEBP format instantly in your browser. Optimize for modern web delivery.',
  },
  alternates: {
    canonical: 'https://pixconvert.com/heic-to-webp',
  },
}

const tool = TOOLS.find(t => t.id === 'heic-to-webp')!

export default function HEICToWEBPPage() {
  const faqData = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'How do I convert HEIC to WEBP?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Upload your HEIC images, choose a quality level, and click Convert. The conversion happens instantly in your browser with no upload required.',
        },
      },
      {
        '@type': 'Question',
        name: 'Why convert HEIC to WEBP?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'WEBP offers smaller file sizes and broad modern browser support, which makes it great for web delivery.',
        },
      },
      {
        '@type': 'Question',
        name: 'Will transparency be preserved?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes, WEBP supports transparency so your images will retain their alpha channel after conversion.',
        },
      },
      {
        '@type': 'Question',
        name: 'Is HEIC to WEBP conversion free?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes, our HEIC to WEBP converter is completely free to use with no hidden costs or limitations.',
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
          <h2 className="mb-8 text-3xl font-bold text-center">How to Convert HEIC to WEBP</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground text-xl font-bold">
                1
              </div>
              <h3 className="mb-2 text-xl font-semibold">Upload HEIC Images</h3>
              <p className="text-muted-foreground">
                Drag and drop your HEIC files or click to select them. You can upload up to 20 files at once.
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
              <h3 className="mb-2 text-xl font-semibold">Download WEBP Files</h3>
              <p className="text-muted-foreground">
                Click Convert to process your images, then download individual files or all at once as a ZIP.
              </p>
            </div>
          </div>
        </div>

        {/* Format Comparison */}
        <div className="mt-16 max-w-4xl mx-auto">
          <h2 className="mb-8 text-3xl font-bold text-center">HEIC vs WEBP: Which Should You Choose?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rounded-lg border p-6">
              <h3 className="mb-4 text-xl font-semibold text-blue-600">HEIC Format</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Excellent compression</li>
                <li>• Smaller files than JPG</li>
                <li>• High quality</li>
                <li>• Limited compatibility</li>
                <li>• Common on iOS</li>
              </ul>
            </div>
            <div className="rounded-lg border p-6">
              <h3 className="mb-4 text-xl font-semibold text-green-600">WEBP Format</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Smaller file sizes</li>
                <li>• Supports transparency</li>
                <li>• Broad modern browser support</li>
                <li>• Great for web delivery</li>
                <li>• Easy to work with</li>
              </ul>
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div className="mt-16 max-w-4xl mx-auto">
          <h2 className="mb-8 text-3xl font-bold text-center">Frequently Asked Questions</h2>
          <div className="space-y-6">
            <div className="rounded-lg border p-6">
              <h3 className="mb-2 text-lg font-semibold">How do I convert HEIC to WEBP?</h3>
              <p className="text-muted-foreground">
                Upload your HEIC images, choose a quality level, and click Convert. The conversion happens instantly in your browser with no upload required.
              </p>
            </div>
            <div className="rounded-lg border p-6">
              <h3 className="mb-2 text-lg font-semibold">Why convert HEIC to WEBP?</h3>
              <p className="text-muted-foreground">
                WEBP delivers smaller file sizes and works well across modern browsers and tools.
              </p>
            </div>
            <div className="rounded-lg border p-6">
              <h3 className="mb-2 text-lg font-semibold">Will transparency be preserved?</h3>
              <p className="text-muted-foreground">
                Yes, WEBP supports transparency so your images will retain their alpha channel after conversion.
              </p>
            </div>
          </div>
        </div>

        {/* Related Tools */}
        <div className="mt-16 max-w-4xl mx-auto">
          <h2 className="mb-8 text-3xl font-bold text-center">Related Tools</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <a
              href="/heic-to-jpg"
              className="block rounded-lg border p-6 hover:shadow-md transition-shadow"
            >
              <h3 className="mb-2 text-lg font-semibold">HEIC to JPG Converter</h3>
              <p className="text-muted-foreground">
                Convert HEIC images to JPG format for broader compatibility.
              </p>
            </a>
            <a
              href="/heic-to-png"
              className="block rounded-lg border p-6 hover:shadow-md transition-shadow"
            >
              <h3 className="mb-2 text-lg font-semibold">HEIC to PNG Converter</h3>
              <p className="text-muted-foreground">
                Convert HEIC images to PNG format with lossless quality and transparency support.
              </p>
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
