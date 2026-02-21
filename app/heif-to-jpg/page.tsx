import { Metadata } from 'next'
import { ConverterPage } from '@/components/converter-page'
import { ConverterPageSchemas } from '@/components/converter-page-schemas'
import { TOOLS } from '@/lib/config'

export const metadata: Metadata = {
  title: 'HEIF to JPG Converter (Fast, Browser-based)',
  description: 'Convert HEIF images to JPG format instantly in your browser. Improve compatibility for sharing and editing. No uploads, completely private, 100% free.',
  keywords: [
    'heif to jpg',
    'heif to jpeg',
    'image converter',
    'jpg converter',
    'heif converter',
    'browser converter',
    'free converter',
    'privacy',
    'no upload',
  ],
  openGraph: {
    title: 'HEIF to JPG Converter (Fast, Browser-based)',
    description: 'Convert HEIF images to JPG format instantly in your browser. Improve compatibility for sharing and editing.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'HEIF to JPG Converter (Fast, Browser-based)',
    description: 'Convert HEIF images to JPG format instantly in your browser. Improve compatibility for sharing and editing.',
  },
  alternates: {
    canonical: 'https://pixconvert.com/heif-to-jpg',
  },
}

const tool = TOOLS.find(t => t.id === 'heif-to-jpg')!

export default function HEIFToJPGPage() {
  const faqData = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'How do I convert HEIF to JPG?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Upload your HEIF images, choose a quality level, and click Convert. The conversion happens instantly in your browser with no upload required.',
        },
      },
      {
        '@type': 'Question',
        name: 'Why convert HEIF to JPG?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'JPG is universally supported, which makes it the best option for sharing and editing.',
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
        name: 'Is HEIF to JPG conversion free?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes, our HEIF to JPG converter is completely free to use with no hidden costs or limitations.',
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
          <h2 className="mb-8 text-3xl font-bold text-center">How to Convert HEIF to JPG</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground text-xl font-bold">
                1
              </div>
              <h3 className="mb-2 text-xl font-semibold">Upload HEIF Images</h3>
              <p className="text-muted-foreground">
                Drag and drop your HEIF files or click to select them. You can upload up to 20 files at once.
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
          <h2 className="mb-8 text-3xl font-bold text-center">HEIF vs JPG: Which Should You Choose?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rounded-lg border p-6">
              <h3 className="mb-4 text-xl font-semibold text-blue-600">HEIF Format</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Great compression efficiency</li>
                <li>• High quality</li>
                <li>• Limited compatibility</li>
                <li>• Common on Apple devices</li>
                <li>• Good for storage</li>
              </ul>
            </div>
            <div className="rounded-lg border p-6">
              <h3 className="mb-4 text-xl font-semibold text-green-600">JPG Format</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Universal compatibility</li>
                <li>• Great for photos</li>
                <li>• Adjustable quality</li>
                <li>• No transparency</li>
                <li>• Widely supported</li>
              </ul>
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div className="mt-16 max-w-4xl mx-auto">
          <h2 className="mb-8 text-3xl font-bold text-center">Frequently Asked Questions</h2>
          <div className="space-y-6">
            <div className="rounded-lg border p-6">
              <h3 className="mb-2 text-lg font-semibold">How do I convert HEIF to JPG?</h3>
              <p className="text-muted-foreground">
                Upload your HEIF images, choose a quality level, and click Convert. The conversion happens instantly in your browser with no upload required.
              </p>
            </div>
            <div className="rounded-lg border p-6">
              <h3 className="mb-2 text-lg font-semibold">Why convert HEIF to JPG?</h3>
              <p className="text-muted-foreground">
                JPG works everywhere, which makes it the most reliable format for sharing and editing.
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
              href="/heic-to-jpg"
              className="block rounded-lg border p-6 hover:shadow-md transition-shadow"
            >
              <h3 className="mb-2 text-lg font-semibold">HEIC to JPG Converter</h3>
              <p className="text-muted-foreground">
                Convert HEIC images to JPG format for broader compatibility.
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
