import { Metadata } from 'next'
import { ConverterPage } from '@/components/converter-page'
import { ConverterPageSchemas } from '@/components/converter-page-schemas'
import { TOOLS } from '@/lib/config'

export const metadata: Metadata = {
  title: 'GIF to JPG Converter (Browser-based)',
  description: 'Convert GIF images to JPG format instantly in your browser. Great for smaller file sizes. No uploads, completely private, 100% free.',
  keywords: [
    'gif to jpg',
    'gif to jpeg',
    'image converter',
    'jpg converter',
    'browser converter',
    'free converter',
    'privacy',
    'no upload',
  ],
  openGraph: {
    title: 'GIF to JPG Converter (Browser-based)',
    description: 'Convert GIF images to JPG format instantly in your browser. Great for smaller file sizes.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GIF to JPG Converter (Browser-based)',
    description: 'Convert GIF images to JPG format instantly in your browser. Great for smaller file sizes.',
  },
  alternates: {
    canonical: 'https://pixconvert.com/gif-to-jpg',
  },
}

const tool = TOOLS.find(t => t.id === 'gif-to-jpg')!

export default function GIFToJPGPage() {
  const faqData = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'How do I convert GIF to JPG?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Upload your GIF images and click Convert. Everything happens in your browser.',
        },
      },
      {
        '@type': 'Question',
        name: 'What about animated GIFs?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Animated GIFs will be converted using the first frame only.',
        },
      },
      {
        '@type': 'Question',
        name: 'Is GIF to JPG conversion free?',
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
          <h2 className="mb-8 text-3xl font-bold text-center">How to Convert GIF to JPG</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground text-xl font-bold">
                1
              </div>
              <h3 className="mb-2 text-xl font-semibold">Upload GIF Files</h3>
              <p className="text-muted-foreground">Drag and drop GIF files or click to select them.</p>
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
              <h3 className="mb-2 text-xl font-semibold">Download JPG</h3>
              <p className="text-muted-foreground">Convert and download your JPG files instantly.</p>
            </div>
          </div>
        </div>

        <div className="mt-16 max-w-4xl mx-auto">
          <h2 className="mb-8 text-3xl font-bold text-center">Related Tools</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <a href="/jpg-to-gif" className="block rounded-lg border p-6 hover:shadow-md transition-shadow">
              <h3 className="mb-2 text-lg font-semibold">JPG to GIF Converter</h3>
              <p className="text-muted-foreground">Convert JPG images to GIF format for compatibility.</p>
            </a>
            <a href="/gif-to-png" className="block rounded-lg border p-6 hover:shadow-md transition-shadow">
              <h3 className="mb-2 text-lg font-semibold">GIF to PNG Converter</h3>
              <p className="text-muted-foreground">Convert GIF images to PNG format with lossless quality.</p>
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
