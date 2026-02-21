import { Metadata } from 'next'
import { ConverterPage } from '@/components/converter-page'
import { ConverterPageSchemas } from '@/components/converter-page-schemas'
import { TOOLS } from '@/lib/config'

export const metadata: Metadata = {
  title: 'GIF to MP4 Converter (Browser-based)',
  description: 'Convert GIF animations to MP4 video format instantly in your browser. Smaller files and better compatibility. No uploads, completely private, 100% free.',
  keywords: [
    'gif to mp4',
    'gif converter',
    'mp4 converter',
    'video converter',
    'browser converter',
    'free converter',
    'privacy',
    'no upload',
  ],
  openGraph: {
    title: 'GIF to MP4 Converter (Browser-based)',
    description: 'Convert GIF animations to MP4 video format instantly in your browser. Smaller files and better compatibility.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GIF to MP4 Converter (Browser-based)',
    description: 'Convert GIF animations to MP4 video format instantly in your browser. Smaller files and better compatibility.',
  },
  alternates: {
    canonical: 'https://pixconvert.com/gif-to-mp4',
  },
}

const tool = TOOLS.find(t => t.id === 'gif-to-mp4')!

export default function GIFToMP4Page() {
  const faqData = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'How do I convert GIF to MP4?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Upload your GIF files, choose a quality level, and click Convert. Everything happens in your browser.',
        },
      },
      {
        '@type': 'Question',
        name: 'Why convert GIF to MP4?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'MP4 files are usually smaller and more compatible across devices and platforms.',
        },
      },
      {
        '@type': 'Question',
        name: 'Is GIF to MP4 conversion free?',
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
          <h2 className="mb-8 text-3xl font-bold text-center">How to Convert GIF to MP4</h2>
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
              <h3 className="mb-2 text-xl font-semibold">Download MP4</h3>
              <p className="text-muted-foreground">Convert and download your MP4 files instantly.</p>
            </div>
          </div>
        </div>

        <div className="mt-16 max-w-4xl mx-auto">
          <h2 className="mb-8 text-3xl font-bold text-center">Related Tools</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <a href="/mp4-to-gif" className="block rounded-lg border p-6 hover:shadow-md transition-shadow">
              <h3 className="mb-2 text-lg font-semibold">MP4 to GIF Converter</h3>
              <p className="text-muted-foreground">Convert MP4 videos to GIF animations.</p>
            </a>
            <a href="/gif-to-avi" className="block rounded-lg border p-6 hover:shadow-md transition-shadow">
              <h3 className="mb-2 text-lg font-semibold">GIF to AVI Converter</h3>
              <p className="text-muted-foreground">Convert GIF animations to AVI video format.</p>
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
