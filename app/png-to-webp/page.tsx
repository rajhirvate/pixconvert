import { Metadata } from 'next'
import { ConverterPage } from '@/components/converter-page'
import { ConverterPageSchemas } from '@/components/converter-page-schemas'
import { TOOLS } from '@/lib/config'

export const metadata: Metadata = {
  title: 'PNG to WEBP Converter (Compress without quality loss)',
  description: 'Convert PNG images to WEBP format instantly in your browser. Reduce file sizes by up to 50% while maintaining quality. No uploads, completely private, 100% free.',
  keywords: [
    'png to webp',
    'image converter',
    'webp converter',
    'compress png',
    'web optimization',
    'browser converter',
    'free converter',
    'privacy',
    'no upload',
  ],
  openGraph: {
    title: 'PNG to WEBP Converter (Compress without quality loss)',
    description: 'Convert PNG images to WEBP format instantly in your browser. Reduce file sizes by up to 50% while maintaining quality.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PNG to WEBP Converter (Compress without quality loss)',
    description: 'Convert PNG images to WEBP format instantly in your browser. Reduce file sizes by up to 50% while maintaining quality.',
  },
  alternates: {
    canonical: 'https://pixconvert.com/png-to-webp',
  },
}

const tool = TOOLS.find(t => t.id === 'png-to-webp')!

export default function PNGToWebPPage() {
  const faqData = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'How do I convert PNG to WEBP?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Upload your PNG images, adjust quality settings, and click Convert. The conversion happens instantly in your browser with no upload required.',
        },
      },
      {
        '@type': 'Question',
        name: 'What are the benefits of WEBP format?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'WEBP provides 25-50% smaller file sizes compared to PNG while maintaining similar quality. It supports both lossy and lossless compression.',
        },
      },
      {
        '@type': 'Question',
        name: 'Is PNG to WEBP conversion free?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes, our PNG to WEBP converter is completely free to use with no hidden costs or limitations.',
        },
      },
      {
        '@type': 'Question',
        name: 'Will WEBP files work on all browsers?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'WEBP is supported by all modern browsers including Chrome, Firefox, Safari, and Edge. For older browsers, you may need to provide fallback formats.',
        },
      },
      {
        '@type': 'Question',
        name: 'Can I convert PNG with transparency to WEBP?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes, WEBP supports transparency just like PNG, so your transparent images will maintain their alpha channel during conversion.',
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
          <h2 className="mb-8 text-3xl font-bold text-center">How to Convert PNG to WEBP</h2>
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
              <h3 className="mb-2 text-xl font-semibold">Adjust Quality</h3>
              <p className="text-muted-foreground">
                Choose your preferred quality level. Higher quality means larger files but better image quality.
              </p>
            </div>
            <div className="text-center">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground text-xl font-bold">
                3
              </div>
              <h3 className="mb-2 text-xl font-semibold">Download WEBP Files</h3>
              <p className="text-muted-foreground">
                Click Convert to process your images, then download individual files or all at once as a ZIP.
              </p>
            </div>
          </div>
        </div>

        {/* Format Comparison */}
        <div className="mt-16 max-w-4xl mx-auto">
          <h2 className="mb-8 text-3xl font-bold text-center">PNG vs WEBP: Which Should You Choose?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rounded-lg border p-6">
              <h3 className="mb-4 text-xl font-semibold text-green-600">PNG Format</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Lossless compression for perfect quality</li>
                <li>• Excellent for graphics and logos</li>
                <li>• Supports transparency (alpha channel)</li>
                <li>• Larger file sizes</li>
                <li>• Universal browser support</li>
              </ul>
            </div>
            <div className="rounded-lg border p-6">
              <h3 className="mb-4 text-xl font-semibold text-blue-600">WEBP Format</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• 25-50% smaller file sizes than PNG</li>
                <li>• Supports both lossy and lossless compression</li>
                <li>• Supports transparency like PNG</li>
                <li>• Better web performance</li>
                <li>• Modern browser support</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Benefits Section */}
        <div className="mt-16 max-w-4xl mx-auto">
          <h2 className="mb-8 text-3xl font-bold text-center">Why Convert PNG to WEBP?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-green-600 text-xl font-bold">
                💾
              </div>
              <h3 className="mb-2 text-xl font-semibold">Smaller File Sizes</h3>
              <p className="text-muted-foreground">
                Reduce your image file sizes by 25-50% compared to PNG while maintaining excellent quality.
              </p>
            </div>
            <div className="text-center">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-blue-600 text-xl font-bold">
                ⚡
              </div>
              <h3 className="mb-2 text-xl font-semibold">Faster Loading</h3>
              <p className="text-muted-foreground">
                Smaller files mean faster website loading times and better user experience.
              </p>
            </div>
            <div className="text-center">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-purple-100 text-purple-600 text-xl font-bold">
                🎨
              </div>
              <h3 className="mb-2 text-xl font-semibold">Quality Preserved</h3>
              <p className="text-muted-foreground">
                Maintain transparency and quality while significantly reducing file size.
              </p>
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div className="mt-16 max-w-4xl mx-auto">
          <h2 className="mb-8 text-3xl font-bold text-center">Frequently Asked Questions</h2>
          <div className="space-y-6">
            <div className="rounded-lg border p-6">
              <h3 className="mb-2 text-lg font-semibold">How do I convert PNG to WEBP?</h3>
              <p className="text-muted-foreground">
                Upload your PNG images, adjust quality settings, and click Convert. The conversion happens instantly in your browser with no upload required.
              </p>
            </div>
            <div className="rounded-lg border p-6">
              <h3 className="mb-2 text-lg font-semibold">What are the benefits of WEBP format?</h3>
              <p className="text-muted-foreground">
                WEBP provides 25-50% smaller file sizes compared to PNG while maintaining similar quality. It supports both lossy and lossless compression.
              </p>
            </div>
            <div className="rounded-lg border p-6">
              <h3 className="mb-2 text-lg font-semibold">Is PNG to WEBP conversion free?</h3>
              <p className="text-muted-foreground">
                Yes, our PNG to WEBP converter is completely free to use with no hidden costs or limitations.
              </p>
            </div>
            <div className="rounded-lg border p-6">
              <h3 className="mb-2 text-lg font-semibold">Will WEBP files work on all browsers?</h3>
              <p className="text-muted-foreground">
                WEBP is supported by all modern browsers including Chrome, Firefox, Safari, and Edge. For older browsers, you may need to provide fallback formats.
              </p>
            </div>
          </div>
        </div>

        {/* Related Tools */}
        <div className="mt-16 max-w-4xl mx-auto">
          <h2 className="mb-8 text-3xl font-bold text-center">Related Tools</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <a
              href="/jpg-to-png"
              className="block rounded-lg border p-6 hover:shadow-md transition-shadow"
            >
              <h3 className="mb-2 text-lg font-semibold">JPG to PNG Converter</h3>
              <p className="text-muted-foreground">
                Convert JPG images to PNG format for lossless quality and transparency support.
              </p>
            </a>
            <a
              href="/jpg-to-webp"
              className="block rounded-lg border p-6 hover:shadow-md transition-shadow"
            >
              <h3 className="mb-2 text-lg font-semibold">JPG to WEBP Converter</h3>
              <p className="text-muted-foreground">
                Convert JPG images to WEBP format for modern web optimization and smaller file sizes.
              </p>
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
