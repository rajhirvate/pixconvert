import { Metadata } from 'next'
import { ConverterPage } from '@/components/converter-page'
import { ConverterPageSchemas } from '@/components/converter-page-schemas'
import { TOOLS } from '@/lib/config'

export const metadata: Metadata = {
  title: 'PNG to JPG Converter (Fast, Browser-based)',
  description: 'Convert PNG images to JPG format instantly in your browser. Reduce file sizes for faster sharing and compatibility. No uploads, completely private, 100% free.',
  keywords: [
    'png to jpg',
    'png to jpeg',
    'image converter',
    'jpg converter',
    'compress png',
    'browser converter',
    'free converter',
    'privacy',
    'no upload',
  ],
  openGraph: {
    title: 'PNG to JPG Converter (Fast, Browser-based)',
    description: 'Convert PNG images to JPG format instantly in your browser. Reduce file sizes for faster sharing and compatibility.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PNG to JPG Converter (Fast, Browser-based)',
    description: 'Convert PNG images to JPG format instantly in your browser. Reduce file sizes for faster sharing and compatibility.',
  },
  alternates: {
    canonical: 'https://pixconvert.com/png-to-jpg',
  },
}

const tool = TOOLS.find(t => t.id === 'png-to-jpg')!

export default function PNGToJPGPage() {
  const faqData = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'How do I convert PNG to JPG?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Upload your PNG images, choose a quality level, and click Convert. The conversion happens instantly in your browser with no upload required.',
        },
      },
      {
        '@type': 'Question',
        name: 'Why convert PNG to JPG?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'JPG files are usually smaller than PNG files, making them faster to share and easier to use on websites or in emails.',
        },
      },
      {
        '@type': 'Question',
        name: 'Will PNG transparency be preserved?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'JPG does not support transparency. Transparent areas will be filled with a solid background during conversion.',
        },
      },
      {
        '@type': 'Question',
        name: 'Is PNG to JPG conversion free?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes, our PNG to JPG converter is completely free to use with no hidden costs or limitations.',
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
          <h2 className="mb-8 text-3xl font-bold text-center">How to Convert PNG to JPG</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground text-xl font-bold">
                1
              </div>
              <h3 className="mb-2 text-xl font-semibold">Upload PNG Images</h3>
              <p className="text-muted-foreground">
                Drag and drop your PNG files or click to select them. You can upload up to 20 files at once.
              </p>
            </div>
            <div className="text-center">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground text-xl font-bold">
                2
              </div>
              <h3 className="mb-2 text-xl font-semibold">Choose Quality</h3>
              <p className="text-muted-foreground">
                Adjust the quality slider to balance image clarity and file size.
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
          <h2 className="mb-8 text-3xl font-bold text-center">PNG vs JPG: Which Should You Choose?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rounded-lg border p-6">
              <h3 className="mb-4 text-xl font-semibold text-green-600">PNG Format</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Lossless compression for perfect quality</li>
                <li>• Supports transparency</li>
                <li>• Larger file sizes</li>
                <li>• Ideal for graphics and text</li>
                <li>• Widely supported</li>
              </ul>
            </div>
            <div className="rounded-lg border p-6">
              <h3 className="mb-4 text-xl font-semibold text-blue-600">JPG Format</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Smaller file sizes</li>
                <li>• Best for photos</li>
                <li>• No transparency</li>
                <li>• Adjustable quality</li>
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
              <h3 className="mb-2 text-lg font-semibold">How do I convert PNG to JPG?</h3>
              <p className="text-muted-foreground">
                Upload your PNG images, choose a quality level, and click Convert. The conversion happens instantly in your browser with no upload required.
              </p>
            </div>
            <div className="rounded-lg border p-6">
              <h3 className="mb-2 text-lg font-semibold">Why convert PNG to JPG?</h3>
              <p className="text-muted-foreground">
                JPG files are typically smaller than PNG, making them easier to share and faster to load on websites.
              </p>
            </div>
            <div className="rounded-lg border p-6">
              <h3 className="mb-2 text-lg font-semibold">Will PNG transparency be preserved?</h3>
              <p className="text-muted-foreground">
                JPG does not support transparency. Transparent areas will be filled with a solid background during conversion.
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
