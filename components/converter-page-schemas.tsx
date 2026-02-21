import { ToolConfig } from '@/lib/types'
import { ORG_URL, breadcrumbSchema, softwareApplicationSchema, toJsonLd, webPageSchema } from '@/lib/schema'

interface ConverterPageSchemasProps {
  tool: ToolConfig
}

export function ConverterPageSchemas({ tool }: ConverterPageSchemasProps) {
  const pageUrl = `${ORG_URL}${tool.route}`

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: toJsonLd(softwareApplicationSchema(tool, pageUrl)),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: toJsonLd(
            breadcrumbSchema([
              { name: 'Home', url: `${ORG_URL}/` },
              { name: 'Image Converters', url: `${ORG_URL}/image-converters` },
              { name: tool.name, url: pageUrl },
            ])
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: toJsonLd(
            webPageSchema({
              name: tool.name,
              url: pageUrl,
              description: tool.description,
            })
          ),
        }}
      />
    </>
  )
}
