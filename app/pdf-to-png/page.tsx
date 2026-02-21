import { Metadata } from 'next'
import { ConverterPage } from '@/components/converter-page'
import { ConverterPageSchemas } from '@/components/converter-page-schemas'
import { TOOLS } from '@/lib/config'

export const metadata: Metadata = {
  title: 'PDF to PNG Converter (Fast, Browser-based)',
  description: 'Convert PDF pages to PNG images instantly in your browser. Great for sharing and editing. No uploads, completely private, 100% free.',
  keywords: [
    'pdf to png',
    'pdf converter',
    'image converter',
    'browser converter',
    'free converter',
    'privacy',
    'no upload',
  ],
  openGraph: {
    title: 'PDF to PNG Converter (Fast, Browser-based)',
    description: 'Convert PDF pages to PNG images instantly in your browser. Great for sharing and editing.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PDF to PNG Converter (Fast, Browser-based)',
    description: 'Convert PDF pages to PNG images instantly in your browser. Great for sharing and editing.',
  },
  alternates: {
    canonical: 'https://pixconvert.com/pdf-to-png',
  },
}

const tool = TOOLS.find(t => t.id === 'pdf-to-png')!

export default function PDFToPNGPage() {
  const faqData = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'How do I convert PDF to PNG?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Upload your PDF and click Convert. The first page is rendered as a PNG image in your browser.',
        },
      },
      {
        '@type': 'Question',
        name: 'Does it upload my PDF?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'No. Everything happens locally in your browser, so your files stay private.',
        },
      },
      {
        '@type': 'Question',
        name: 'Is PDF to PNG conversion free?',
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
          <h2 className="mb-8 text-3xl font-bold text-center">How to Convert PDF to PNG</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground text-xl font-bold">
                1
              </div>
              <h3 className="mb-2 text-xl font-semibold">Upload PDF</h3>
              <p className="text-muted-foreground">Drag and drop a PDF file or click to select it.</p>
            </div>
            <div>
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground text-xl font-bold">
                2
              </div>
              <h3 className="mb-2 text-xl font-semibold">Convert Page</h3>
              <p className="text-muted-foreground">Convert the first page to PNG instantly.</p>
            </div>
            <div>
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground text-xl font-bold">
                3
              </div>
              <h3 className="mb-2 text-xl font-semibold">Download PNG</h3>
              <p className="text-muted-foreground">Save the PNG image to your device.</p>
            </div>
          </div>
        </div>

        <div className="mt-16 max-w-4xl mx-auto">
          <h2 className="mb-8 text-3xl font-bold text-center">Related Tools</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <a href="/png-to-pdf" className="block rounded-lg border p-6 hover:shadow-md transition-shadow">
              <h3 className="mb-2 text-lg font-semibold">PNG to PDF Converter</h3>
              <p className="text-muted-foreground">Convert PNG images to PDF format for easy sharing.</p>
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
