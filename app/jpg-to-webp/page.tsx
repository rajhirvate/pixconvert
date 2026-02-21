import { Metadata } from 'next'
import { ConverterPage } from '@/components/converter-page'
import { ConverterPageSchemas } from '@/components/converter-page-schemas'
import { TOOLS } from '@/lib/config'

export const metadata: Metadata = {
  title: 'JPG to WEBP Converter (Smaller files for the web)',
  description: 'Convert JPG images to WEBP format instantly in your browser. Reduce file sizes by up to 35% while maintaining quality. Perfect for web optimization. No uploads, completely private, 100% free.',
  keywords: [
    'jpg to webp',
    'jpeg to webp',
    'image converter',
    'webp converter',
    'web optimization',
    'compress jpg',
    'browser converter',
    'free converter',
    'privacy',
    'no upload',
  ],
  openGraph: {
    title: 'JPG to WEBP Converter (Smaller files for the web)',
    description: 'Convert JPG images to WEBP format instantly in your browser. Reduce file sizes by up to 35% while maintaining quality.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'JPG to WEBP Converter (Smaller files for the web)',
    description: 'Convert JPG images to WEBP format instantly in your browser. Reduce file sizes by up to 35% while maintaining quality.',
  },
  alternates: {
    canonical: 'https://pixconvert.com/jpg-to-webp',
  },
}

const tool = TOOLS.find(t => t.id === 'jpg-to-webp')!

export default function JPGToWebPPage() {
  const faqData = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'How do I convert JPG to WEBP?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Upload your JPG images, adjust quality settings, and click Convert. The conversion happens instantly in your browser with no upload required.',
        },
      },
      {
        '@type': 'Question',
        name: 'What are the benefits of WEBP over JPG?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'WEBP typically provides 25-35% smaller file sizes compared to JPG at the same quality level, making it perfect for web optimization.',
        },
      },
      {
        '@type': 'Question',
        name: 'Is JPG to WEBP conversion free?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes, our JPG to WEBP converter is completely free to use with no hidden costs or limitations.',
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
        name: 'Can I control the quality of WEBP conversion?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes, you can adjust the quality from 1-100% to balance file size and image quality according to your needs.',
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
          <h2 className="mb-8 text-3xl font-bold text-center">How to Convert JPG to WEBP</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground text-xl font-bold">
                1
              </div>
              <h3 className="mb-2 text-xl font-semibold">Upload JPG Images</h3>
              <p className="text-muted-foreground">
                Drag and drop your JPG files or click to select them. You can upload up to 20 files at once.
              </p>
            </div>
            <div className="text-center">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground text-xl font-bold">
                2
              </div>
              <h3 className="mb-2 text-xl font-semibold">Choose Quality</h3>
              <p className="text-muted-foreground">
                Select your preferred quality level. Higher quality means larger files but better image quality.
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
          <h2 className="mb-8 text-3xl font-bold text-center">JPG vs WEBP: Which Should You Choose?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rounded-lg border p-6">
              <h3 className="mb-4 text-xl font-semibold text-orange-600">JPG Format</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Lossy compression for smaller file sizes</li>
                <li>• Perfect for photographs and complex images</li>
                <li>• Supports millions of colors</li>
                <li>• Universal browser support</li>
                <li>• No transparency support</li>
              </ul>
            </div>
            <div className="rounded-lg border p-6">
              <h3 className="mb-4 text-xl font-semibold text-blue-600">WEBP Format</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• 25-35% smaller than JPG at same quality</li>
                <li>• Supports both lossy and lossless compression</li>
                <li>• Can support transparency (unlike JPG)</li>
                <li>• Modern browser support</li>
                <li>• Better web performance</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Benefits Section */}
        <div className="mt-16 max-w-4xl mx-auto">
          <h2 className="mb-8 text-3xl font-bold text-center">Why Convert JPG to WEBP?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-green-600 text-xl font-bold">
                📦
              </div>
              <h3 className="mb-2 text-xl font-semibold">Smaller File Sizes</h3>
              <p className="text-muted-foreground">
                Reduce your image file sizes by 25-35% compared to JPG while maintaining excellent quality.
              </p>
            </div>
            <div className="text-center">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-blue-600 text-xl font-bold">
                🌐
              </div>
              <h3 className="mb-2 text-xl font-semibold">Web Optimization</h3>
              <p className="text-muted-foreground">
                Perfect for modern web development with faster loading times and better SEO performance.
              </p>
            </div>
            <div className="text-center">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-purple-100 text-purple-600 text-xl font-bold">
                🎯
              </div>
              <h3 className="mb-2 text-xl font-semibold">Quality Control</h3>
              <p className="text-muted-foreground">
                Fine-tune the balance between file size and image quality with precise quality controls.
              </p>
            </div>
          </div>
        </div>

        {/* Use Cases */}
        <div className="mt-16 max-w-4xl mx-auto">
          <h2 className="mb-8 text-3xl font-bold text-center">Perfect For</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-lg border p-6">
              <h3 className="mb-3 text-lg font-semibold">Website Images</h3>
              <p className="text-muted-foreground">
                Optimize your website images for faster loading and better user experience. WEBP is ideal for hero images, product photos, and galleries.
              </p>
            </div>
            <div className="rounded-lg border p-6">
              <h3 className="mb-3 text-lg font-semibold">Social Media</h3>
              <p className="text-muted-foreground">
                Create smaller, high-quality images for social media posts that load quickly and look great on all devices.
              </p>
            </div>
            <div className="rounded-lg border p-6">
              <h3 className="mb-3 text-lg font-semibold">Email Marketing</h3>
              <p className="text-muted-foreground">
                Reduce email attachment sizes while maintaining image quality for better deliverability and user experience.
              </p>
            </div>
            <div className="rounded-lg border p-6">
              <h3 className="mb-3 text-lg font-semibold">Mobile Apps</h3>
              <p className="text-muted-foreground">
                Optimize images for mobile applications to reduce download times and improve app performance.
              </p>
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div className="mt-16 max-w-4xl mx-auto">
          <h2 className="mb-8 text-3xl font-bold text-center">Frequently Asked Questions</h2>
          <div className="space-y-6">
            <div className="rounded-lg border p-6">
              <h3 className="mb-2 text-lg font-semibold">How do I convert JPG to WEBP?</h3>
              <p className="text-muted-foreground">
                Upload your JPG images, adjust quality settings, and click Convert. The conversion happens instantly in your browser with no upload required.
              </p>
            </div>
            <div className="rounded-lg border p-6">
              <h3 className="mb-2 text-lg font-semibold">What are the benefits of WEBP over JPG?</h3>
              <p className="text-muted-foreground">
                WEBP typically provides 25-35% smaller file sizes compared to JPG at the same quality level, making it perfect for web optimization.
              </p>
            </div>
            <div className="rounded-lg border p-6">
              <h3 className="mb-2 text-lg font-semibold">Is JPG to WEBP conversion free?</h3>
              <p className="text-muted-foreground">
                Yes, our JPG to WEBP converter is completely free to use with no hidden costs or limitations.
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
              href="/png-to-webp"
              className="block rounded-lg border p-6 hover:shadow-md transition-shadow"
            >
              <h3 className="mb-2 text-lg font-semibold">PNG to WEBP Converter</h3>
              <p className="text-muted-foreground">
                Convert PNG images to WEBP format for smaller file sizes and better web performance.
              </p>
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
