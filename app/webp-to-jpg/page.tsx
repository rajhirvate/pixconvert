import { Metadata } from 'next'
import { ConverterPage } from '@/components/converter-page'
import { ConverterPageSchemas } from '@/components/converter-page-schemas'
import { TOOLS } from '@/lib/config'

export const metadata: Metadata = {
  title: 'WEBP to JPG Converter (Compatibility, Browser-based)',
  description: 'Convert WEBP images to JPG format instantly in your browser. Improve compatibility for sharing and editing. No uploads, completely private, 100% free.',
  keywords: [
    'webp to jpg',
    'webp to jpeg',
    'image converter',
    'jpg converter',
    'browser converter',
    'free converter',
    'privacy',
    'no upload',
  ],
  openGraph: {
    title: 'WEBP to JPG Converter (Compatibility, Browser-based)',
    description: 'Convert WEBP images to JPG format instantly in your browser. Improve compatibility for sharing and editing.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'WEBP to JPG Converter (Compatibility, Browser-based)',
    description: 'Convert WEBP images to JPG format instantly in your browser. Improve compatibility for sharing and editing.',
  },
  alternates: {
    canonical: 'https://pixconvert.com/webp-to-jpg',
  },
}

const tool = TOOLS.find(t => t.id === 'webp-to-jpg')!

export default function WEBPToJPGPage() {
  const faqData = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'How do I convert WEBP to JPG?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Upload your WEBP images, choose a quality level, and click Convert. The conversion happens instantly in your browser with no upload required.',
        },
      },
      {
        '@type': 'Question',
        name: 'Why convert WEBP to JPG?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'JPG is supported by virtually every device and editor, making it a great choice when compatibility matters.',
        },
      },
      {
        '@type': 'Question',
        name: 'Will transparency be preserved?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'JPG does not support transparency. Any transparent areas will be filled with a solid background during conversion.',
        },
      },
      {
        '@type': 'Question',
        name: 'Is WEBP to JPG conversion free?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes, our WEBP to JPG converter is completely free to use with no hidden costs or limitations.',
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
          <h2 className="mb-8 text-3xl font-bold text-center">How to Convert WEBP to JPG</h2>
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
          <h2 className="mb-8 text-3xl font-bold text-center">WEBP vs JPG: Which Should You Choose?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rounded-lg border p-6">
              <h3 className="mb-4 text-xl font-semibold text-blue-600">WEBP Format</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Smaller file sizes</li>
                <li>• Supports transparency</li>
                <li>• Modern browser support</li>
                <li>• Great for web delivery</li>
                <li>• Limited in some editors</li>
              </ul>
            </div>
            <div className="rounded-lg border p-6">
              <h3 className="mb-4 text-xl font-semibold text-green-600">JPG Format</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Universal compatibility</li>
                <li>• Great for photos</li>
                <li>• Adjustable quality</li>
                <li>• No transparency</li>
                <li>• Slight quality loss</li>
              </ul>
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div className="mt-16 max-w-4xl mx-auto">
          <h2 className="mb-8 text-3xl font-bold text-center">Frequently Asked Questions</h2>
          <div className="space-y-6">
            <div className="rounded-lg border p-6">
              <h3 className="mb-2 text-lg font-semibold">How do I convert WEBP to JPG?</h3>
              <p className="text-muted-foreground">
                Upload your WEBP images, choose a quality level, and click Convert. The conversion happens instantly in your browser with no upload required.
              </p>
            </div>
            <div className="rounded-lg border p-6">
              <h3 className="mb-2 text-lg font-semibold">Why convert WEBP to JPG?</h3>
              <p className="text-muted-foreground">
                JPG works everywhere, which makes it a safe choice when you need broad compatibility.
              </p>
            </div>
            <div className="rounded-lg border p-6">
              <h3 className="mb-2 text-lg font-semibold">Will transparency be preserved?</h3>
              <p className="text-muted-foreground">
                JPG does not support transparency, so transparent areas will be filled with a solid background.
              </p>
            </div>
          </div>
        </div>

        {/* Related Tools */}
        <div className="mt-16 max-w-4xl mx-auto">
          <h2 className="mb-8 text-3xl font-bold text-center">Related Tools</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <a
              href="/webp-to-png"
              className="block rounded-lg border p-6 hover:shadow-md transition-shadow"
            >
              <h3 className="mb-2 text-lg font-semibold">WEBP to PNG Converter</h3>
              <p className="text-muted-foreground">
                Convert WEBP images to PNG format with lossless quality and transparency support.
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
