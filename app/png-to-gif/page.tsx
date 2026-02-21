import { Metadata } from 'next'
import { ConverterPage } from '@/components/converter-page'
import { ConverterPageSchemas } from '@/components/converter-page-schemas'
import { TOOLS } from '@/lib/config'

export const metadata: Metadata = {
  title: 'PNG to GIF Converter (Browser-based)',
  description: 'Convert PNG images to GIF format instantly in your browser. Great for compatibility and simple animations. No uploads, completely private, 100% free.',
  keywords: [
    'png to gif',
    'image converter',
    'gif converter',
    'browser converter',
    'free converter',
    'privacy',
    'no upload',
  ],
  openGraph: {
    title: 'PNG to GIF Converter (Browser-based)',
    description: 'Convert PNG images to GIF format instantly in your browser. Great for compatibility and simple animations.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PNG to GIF Converter (Browser-based)',
    description: 'Convert PNG images to GIF format instantly in your browser. Great for compatibility and simple animations.',
  },
  alternates: {
    canonical: 'https://pixconvert.com/png-to-gif',
  },
}

const tool = TOOLS.find(t => t.id === 'png-to-gif')!

export default function PNGToGIFPage() {
  const faqData = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'How do I convert PNG to GIF?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Upload your PNG images and click Convert. Everything happens in your browser.',
        },
      },
      {
        '@type': 'Question',
        name: 'Does PNG to GIF keep transparency?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes, GIF supports transparency so transparent PNGs will preserve it.',
        },
      },
      {
        '@type': 'Question',
        name: 'Is PNG to GIF conversion free?',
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
          <h2 className="mb-8 text-3xl font-bold text-center">How to Convert PNG to GIF</h2>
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
              <h3 className="mb-2 text-xl font-semibold">Download GIF</h3>
              <p className="text-muted-foreground">Convert and download your GIF files instantly.</p>
            </div>
          </div>
        </div>

        <div className="mt-16 max-w-4xl mx-auto">
          <h2 className="mb-8 text-3xl font-bold text-center">Related Tools</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <a href="/gif-to-png" className="block rounded-lg border p-6 hover:shadow-md transition-shadow">
              <h3 className="mb-2 text-lg font-semibold">GIF to PNG Converter</h3>
              <p className="text-muted-foreground">Convert GIF images to PNG format with lossless quality.</p>
            </a>
            <a href="/jpg-to-gif" className="block rounded-lg border p-6 hover:shadow-md transition-shadow">
              <h3 className="mb-2 text-lg font-semibold">JPG to GIF Converter</h3>
              <p className="text-muted-foreground">Convert JPG images to GIF format for compatibility.</p>
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
