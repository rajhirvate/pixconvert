import { Metadata } from 'next'
import { ConverterPage } from '@/components/converter-page'
import { ConverterPageSchemas } from '@/components/converter-page-schemas'
import { TOOLS } from '@/lib/config'

export const metadata: Metadata = {
  title: 'PNG to BMP Converter (Simple, Browser-based)',
  description: 'Convert PNG images to BMP format instantly in your browser. Great for legacy compatibility. No uploads, completely private, 100% free.',
  keywords: [
    'png to bmp',
    'image converter',
    'bmp converter',
    'browser converter',
    'free converter',
    'privacy',
    'no upload',
  ],
  openGraph: {
    title: 'PNG to BMP Converter (Simple, Browser-based)',
    description: 'Convert PNG images to BMP format instantly in your browser. Great for legacy compatibility.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PNG to BMP Converter (Simple, Browser-based)',
    description: 'Convert PNG images to BMP format instantly in your browser. Great for legacy compatibility.',
  },
  alternates: {
    canonical: 'https://pixconvert.com/png-to-bmp',
  },
}

const tool = TOOLS.find(t => t.id === 'png-to-bmp')!

export default function PNGToBMPPage() {
  const faqData = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'How do I convert PNG to BMP?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Upload your PNG images and click Convert. The conversion happens instantly in your browser.',
        },
      },
      {
        '@type': 'Question',
        name: 'Why convert PNG to BMP?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'BMP is a simple, widely supported format often required by legacy tools or workflows.',
        },
      },
      {
        '@type': 'Question',
        name: 'Is PNG to BMP conversion free?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes, it is free with no uploads or hidden fees.',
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
          <h2 className="mb-8 text-3xl font-bold text-center">How to Convert PNG to BMP</h2>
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
              <h3 className="mb-2 text-xl font-semibold">Adjust Options</h3>
              <p className="text-muted-foreground">Resize or remove metadata if needed.</p>
            </div>
            <div>
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground text-xl font-bold">
                3
              </div>
              <h3 className="mb-2 text-xl font-semibold">Download BMP</h3>
              <p className="text-muted-foreground">Convert and download your BMP files instantly.</p>
            </div>
          </div>
        </div>

        <div className="mt-16 max-w-4xl mx-auto">
          <h2 className="mb-8 text-3xl font-bold text-center">Related Tools</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <a href="/bmp-to-png" className="block rounded-lg border p-6 hover:shadow-md transition-shadow">
              <h3 className="mb-2 text-lg font-semibold">BMP to PNG Converter</h3>
              <p className="text-muted-foreground">Convert BMP images to PNG format with lossless quality.</p>
            </a>
            <a href="/png-to-jpg" className="block rounded-lg border p-6 hover:shadow-md transition-shadow">
              <h3 className="mb-2 text-lg font-semibold">PNG to JPG Converter</h3>
              <p className="text-muted-foreground">Convert PNG images to JPG format for smaller file sizes.</p>
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
