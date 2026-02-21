import { Metadata } from 'next'
import { ConverterPage } from '@/components/converter-page'
import { ConverterPageSchemas } from '@/components/converter-page-schemas'
import { TOOLS } from '@/lib/config'

export const metadata: Metadata = {
  title: 'JPG to GIF Converter (Browser-based)',
  description: 'Convert JPG images to GIF format instantly in your browser. Great for compatibility. No uploads, completely private, 100% free.',
  keywords: [
    'jpg to gif',
    'jpeg to gif',
    'image converter',
    'gif converter',
    'browser converter',
    'free converter',
    'privacy',
    'no upload',
  ],
  openGraph: {
    title: 'JPG to GIF Converter (Browser-based)',
    description: 'Convert JPG images to GIF format instantly in your browser. Great for compatibility.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'JPG to GIF Converter (Browser-based)',
    description: 'Convert JPG images to GIF format instantly in your browser. Great for compatibility.',
  },
  alternates: {
    canonical: 'https://pixconvert.com/jpg-to-gif',
  },
}

const tool = TOOLS.find(t => t.id === 'jpg-to-gif')!

export default function JPGToGIFPage() {
  const faqData = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'How do I convert JPG to GIF?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Upload your JPG images and click Convert. Everything happens in your browser.',
        },
      },
      {
        '@type': 'Question',
        name: 'Will quality change?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'GIF uses a limited color palette, so some images may lose detail.',
        },
      },
      {
        '@type': 'Question',
        name: 'Is JPG to GIF conversion free?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes, it is completely free with no uploads or hidden fees.',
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
          <h2 className="mb-8 text-3xl font-bold text-center">How to Convert JPG to GIF</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground text-xl font-bold">
                1
              </div>
              <h3 className="mb-2 text-xl font-semibold">Upload JPG Files</h3>
              <p className="text-muted-foreground">Drag and drop JPG files or click to select them.</p>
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
              <h3 className="mb-2 text-xl font-semibold">Download GIF</h3>
              <p className="text-muted-foreground">Convert and download your GIF files instantly.</p>
            </div>
          </div>
        </div>

        <div className="mt-16 max-w-4xl mx-auto">
          <h2 className="mb-8 text-3xl font-bold text-center">Related Tools</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <a href="/gif-to-jpg" className="block rounded-lg border p-6 hover:shadow-md transition-shadow">
              <h3 className="mb-2 text-lg font-semibold">GIF to JPG Converter</h3>
              <p className="text-muted-foreground">Convert GIF images to JPG format for smaller file sizes.</p>
            </a>
            <a href="/png-to-gif" className="block rounded-lg border p-6 hover:shadow-md transition-shadow">
              <h3 className="mb-2 text-lg font-semibold">PNG to GIF Converter</h3>
              <p className="text-muted-foreground">Convert PNG images to GIF format for compatibility.</p>
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
