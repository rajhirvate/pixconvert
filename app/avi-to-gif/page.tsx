import { Metadata } from 'next'
import { ConverterPage } from '@/components/converter-page'
import { ConverterPageSchemas } from '@/components/converter-page-schemas'
import { TOOLS } from '@/lib/config'

export const metadata: Metadata = {
  title: 'AVI to GIF Converter (Browser-based)',
  description: 'Convert AVI videos to GIF animations instantly in your browser. Perfect for sharing short clips. No uploads, completely private, 100% free.',
  keywords: [
    'avi to gif',
    'video to gif',
    'gif converter',
    'browser converter',
    'free converter',
    'privacy',
    'no upload',
  ],
  openGraph: {
    title: 'AVI to GIF Converter (Browser-based)',
    description: 'Convert AVI videos to GIF animations instantly in your browser. Perfect for sharing short clips.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AVI to GIF Converter (Browser-based)',
    description: 'Convert AVI videos to GIF animations instantly in your browser. Perfect for sharing short clips.',
  },
  alternates: {
    canonical: 'https://pixconvert.com/avi-to-gif',
  },
}

const tool = TOOLS.find(t => t.id === 'avi-to-gif')!

export default function AVIToGIFPage() {
  const faqData = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'How do I convert AVI to GIF?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Upload your AVI file and click Convert. Everything happens in your browser.',
        },
      },
      {
        '@type': 'Question',
        name: 'Will it upload my video?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'No. The conversion runs locally in your browser for full privacy.',
        },
      },
      {
        '@type': 'Question',
        name: 'Is AVI to GIF conversion free?',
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
          <h2 className="mb-8 text-3xl font-bold text-center">How to Convert AVI to GIF</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground text-xl font-bold">
                1
              </div>
              <h3 className="mb-2 text-xl font-semibold">Upload AVI</h3>
              <p className="text-muted-foreground">Drag and drop an AVI file or click to select it.</p>
            </div>
            <div>
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground text-xl font-bold">
                2
              </div>
              <h3 className="mb-2 text-xl font-semibold">Convert to GIF</h3>
              <p className="text-muted-foreground">Convert the video into an animated GIF.</p>
            </div>
            <div>
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground text-xl font-bold">
                3
              </div>
              <h3 className="mb-2 text-xl font-semibold">Download GIF</h3>
              <p className="text-muted-foreground">Save the GIF to your device.</p>
            </div>
          </div>
        </div>

        <div className="mt-16 max-w-4xl mx-auto">
          <h2 className="mb-8 text-3xl font-bold text-center">Related Tools</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <a href="/gif-to-avi" className="block rounded-lg border p-6 hover:shadow-md transition-shadow">
              <h3 className="mb-2 text-lg font-semibold">GIF to AVI Converter</h3>
              <p className="text-muted-foreground">Convert GIF animations to AVI video format.</p>
            </a>
            <a href="/mp4-to-gif" className="block rounded-lg border p-6 hover:shadow-md transition-shadow">
              <h3 className="mb-2 text-lg font-semibold">MP4 to GIF Converter</h3>
              <p className="text-muted-foreground">Convert MP4 videos to GIF animations.</p>
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
