import { SITE_CONFIG } from './config'
import type { ToolConfig, FAQItem } from './types'

export const ORG_NAME = 'PixConvert'
export const ORG_URL = 'https://pixconvert.net'
export const ORG_LOGO = '/pixconvertlogo.png'

export const SEARCH_ACTION_TARGET = `${ORG_URL}/?q={search_term_string}#tools`

export function toJsonLd(data: unknown): string {
  return JSON.stringify(data)
}

export function webPageSchema({
  name,
  url,
  description,
}: {
  name: string
  url: string
  description?: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name,
    url,
    description,
  }
}

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: ORG_NAME,
    url: ORG_URL,
    logo: `${ORG_URL}${ORG_LOGO}`,
  }
}

export function webSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_CONFIG.name,
    url: ORG_URL,
    potentialAction: {
      '@type': 'SearchAction',
      target: SEARCH_ACTION_TARGET,
      'query-input': 'required name=search_term_string',
    },
  }
}

export function searchActionSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'SearchAction',
    target: SEARCH_ACTION_TARGET,
    'query-input': 'required name=search_term_string',
  }
}

export function breadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  }
}

export function faqSchema(items: FAQItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }
}

export function softwareApplicationSchema(tool: ToolConfig, pageUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: tool.name,
    applicationCategory: 'MultimediaApplication',
    operatingSystem: 'Web',
    description: tool.description,
    url: pageUrl,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
  }
}

export function collectionPageSchema({
  name,
  url,
  description,
}: {
  name: string
  url: string
  description?: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name,
    url,
    description,
  }
}

export function articleSchema({
  headline,
  url,
  datePublished,
  dateModified,
  description,
}: {
  headline: string
  url: string
  datePublished?: string
  dateModified?: string
  description?: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline,
    url,
    description,
    datePublished,
    dateModified,
    publisher: {
      '@type': 'Organization',
      name: ORG_NAME,
      url: ORG_URL,
      logo: {
        '@type': 'ImageObject',
        url: `${ORG_URL}${ORG_LOGO}`,
      },
    },
  }
}
