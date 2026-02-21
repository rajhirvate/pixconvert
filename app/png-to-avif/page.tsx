import { Metadata } from 'next'
import { ConverterPage } from '@/components/converter-page'
import { ConverterPageSchemas } from '@/components/converter-page-schemas'
import { TOOLS } from '@/lib/config'

export const metadata: Metadata = {
  title: 'PNG to AVIF Converter (Modern Compression)',
  description: 'Convert PNG images to AVIF format instantly in your browser. Get smaller files with excellent quality. No uploads, completely private, 100% free.',
  keywords: [
    'png to avif',
    'image converter',
    'avif converter',
    'browser converter',
    'free converter',
    'privacy',
    'no upload',
  ],
  openGraph: {
    title: 'PNG to AVIF Converter (Modern Compression)',
    description: 'Convert PNG images to AVIF format instantly in your browser. Get smaller files with excellent quality.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PNG to AVIF Converter (Modern Compression)',
    description: 'Convert PNG images to AVIF format instantly in your browser. Get smaller files with excellent quality.',
  },
  alternates: {
    canonical: 'https://pixconvert.com/png-to-avif',
  },
}

const tool = TOOLS.find(t => t.id === 'png-to-avif')!

export default function PNGToAVIFPage() {
  const faqData = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'How do I convert PNG to AVIF?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Upload your PNG images, choose a quality level, and click Convert. Everything happens in your browser.',
        },
      },
      {
        '@type': 'Question',
        name: 'Why use AVIF?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'AVIF provides excellent compression and quality, which makes it great for modern web delivery.',
        },
      },
      {
        '@type': 'Question',
        name: 'Is PNG to AVIF conversion free?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes, it is completely free with no uploads and no hidden fees.',
        },
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }}
      />
      <ConverterPageSchemas tool={tool} />
      <div className="container mx-auto px-4 py-8">
        <ConverterPage tool={tool} />

        <div className="mt-16 max-w-4xl mx-auto">
          <h2 className="mb-8 text-3xl font-bold text-center">How to Convert PNG to AVIF</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground text-xl font-bold">
                1
              </div>
              <h3 className="mb-2 text-xl font-semibold">Upload PNG Files</h3>
              <p className="text-muted-foreground">Drag and drop PNG files or click to select them.</p>
            </div>
            <div>
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground text-xl font-bold">
                2
              </div>
              <h3 className="mb-2 text-xl font-semibold">Choose Quality</h3>
              <p className="text-muted-foreground">Adjust quality to balance size and clarity.</p>
            </div>
            <div>
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground text-xl font-bold">
                3
              </div>
              <h3 className="mb-2 text-xl font-semibold">Download AVIF</h3>
              <p className="text-muted-foreground">Convert and download your AVIF files instantly.</p>
            </div>
          </div>
        </div>

        <div className="mt-16 max-w-4xl mx-auto">
          <h2 className="mb-8 text-3xl font-bold text-center">Related Tools</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <a href="/avif-to-png" className="block rounded-lg border p-6 hover:shadow-md transition-shadow">
              <h3 className="mb-2 text-lg font-semibold">AVIF to PNG Converter</h3>
              <p className="text-muted-foreground">Convert AVIF images to PNG format with lossless quality.</p>
            </a>
            <a href="/png-to-webp" className="block rounded-lg border p-6 hover:shadow-md transition-shadow">
              <h3 className="mb-2 text-lg font-semibold">PNG to WEBP Converter</h3>
              <p className="text-muted-foreground">Convert PNG images to WEBP format for smaller file sizes.</p>
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
