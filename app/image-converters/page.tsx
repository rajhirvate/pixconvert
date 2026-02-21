import { Metadata } from 'next'
import { ToolsSearch } from '@/components/tools-search'
import { TOOLS } from '@/lib/config'
import {
  ORG_URL,
  breadcrumbSchema,
  collectionPageSchema,
  toJsonLd,
  webPageSchema,
} from '@/lib/schema'

export const metadata: Metadata = {
  title: 'Image Converters',
  description:
    'Browse all PixConvert image converters. Find the right tool for JPG, PNG, WEBP, AVIF, GIF, BMP, HEIC, HEIF, TIFF, PDF, MP4, and AVI.',
  alternates: {
    canonical: 'https://pixconvert.net/image-converters',
  },
}

export default function ImageConvertersPage() {
  const pageUrl = `${ORG_URL}/image-converters`
  return (
    <div className="container mx-auto px-4 py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: toJsonLd(
            collectionPageSchema({
              name: 'Image Converters',
              url: pageUrl,
              description:
                'Browse all PixConvert image converters to find the right tool for your format.',
            })
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: toJsonLd(
            breadcrumbSchema([
              { name: 'Home', url: `${ORG_URL}/` },
              { name: 'Image Converters', url: pageUrl },
            ])
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: toJsonLd(
            webPageSchema({
              name: 'Image Converters',
              url: pageUrl,
              description:
                'Browse all PixConvert image converters to find the right tool for your format.',
            })
          ),
        }}
      />

      <div className="mx-auto max-w-4xl text-center">
        <h1 className="mb-4 text-4xl font-bold">Image Converters</h1>
        <p className="mb-10 text-muted-foreground">
          Browse all converters and pick the format pair you need.
        </p>
      </div>

      <ToolsSearch tools={TOOLS} />
    </div>
  )
}
