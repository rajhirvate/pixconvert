import { Metadata } from 'next'
import { ConverterPage } from '@/components/converter-page'
import { ConverterPageSchemas } from '@/components/converter-page-schemas'
import { TOOLS } from '@/lib/config'

export const metadata: Metadata = {
  title: 'GIF to AVI Converter (Browser-based)',
  description: 'Convert GIF animations to AVI video format instantly in your browser. Great for legacy workflows. No uploads, completely private, 100% free.',
  keywords: [
    'gif to avi',
    'gif converter',
    'avi converter',
    'video converter',
    'browser converter',
    'free converter',
    'privacy',
    'no upload',
  ],
  openGraph: {
    title: 'GIF to AVI Converter (Browser-based)',
    description: 'Convert GIF animations to AVI video format instantly in your browser. Great for legacy workflows.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GIF to AVI Converter (Browser-based)',
    description: 'Convert GIF animations to AVI video format instantly in your browser. Great for legacy workflows.',
  },
  alternates: {
    canonical: 'https://pixconvert.com/gif-to-avi',
  },
}

const tool = TOOLS.find(t => t.id === 'gif-to-avi')!

export default function GIFToAVIPage() {
  const faqData = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'How do I convert GIF to AVI?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Upload your GIF files, choose a quality level, and click Convert. Everything happens in your browser.',
        },
      },
      {
        '@type': 'Question',
        name: 'Why convert GIF to AVI?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'AVI is widely supported in legacy tools and workflows that may not accept GIF or MP4.',
        },
      },
      {
        '@type': 'Question',
        name: 'Is GIF to AVI conversion free?',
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
          <h2 className="mb-8 text-3xl font-bold text-center">How to Convert GIF to AVI</h2>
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
              <h3 className="mb-2 text-xl font-semibold">Download AVI</h3>
              <p className="text-muted-foreground">Convert and download your AVI files instantly.</p>
            </div>
          </div>
        </div>

        <div className="mt-16 max-w-4xl mx-auto">
          <h2 className="mb-8 text-3xl font-bold text-center">Related Tools</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <a href="/avi-to-gif" className="block rounded-lg border p-6 hover:shadow-md transition-shadow">
              <h3 className="mb-2 text-lg font-semibold">AVI to GIF Converter</h3>
              <p className="text-muted-foreground">Convert AVI videos to GIF animations.</p>
            </a>
            <a href="/gif-to-mp4" className="block rounded-lg border p-6 hover:shadow-md transition-shadow">
              <h3 className="mb-2 text-lg font-semibold">GIF to MP4 Converter</h3>
              <p className="text-muted-foreground">Convert GIF animations to MP4 video format.</p>
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
