import { Metadata } from 'next'
import { ORG_URL, toJsonLd, webPageSchema } from '@/lib/schema'

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn more about PixConvert and our privacy-first approach.',
  alternates: {
    canonical: 'https://pixconvert.net/about',
  },
}

export default function AboutPage() {
  const pageUrl = `${ORG_URL}/about`
  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: toJsonLd(
            webPageSchema({
              name: 'About Us',
              url: pageUrl,
              description: 'Learn more about PixConvert and our privacy-first approach.',
            })
          ),
        }}
      />
      <h1 className="mb-6 text-4xl font-bold">About PixConvert</h1>
      <div className="prose prose-lg dark:prose-invert max-w-none">
        <p className="text-muted-foreground">
          PixConvert is a privacy-first, browser-based image conversion tool. We built it to
          make file format conversions fast, reliable, and completely private.
        </p>
        <p className="text-muted-foreground">
          All processing happens locally in your browser, so your files never leave your device.
          That means no uploads, no waiting, and no privacy concerns.
        </p>
        <p className="text-muted-foreground">
          Our mission is to make high-quality image conversion accessible to everyone, without
          compromising on speed or privacy.
        </p>
      </div>
    </div>
  )
}
