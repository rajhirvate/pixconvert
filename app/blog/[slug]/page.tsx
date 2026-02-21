import { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  ORG_URL,
  articleSchema,
  breadcrumbSchema,
  toJsonLd,
  webPageSchema,
} from '@/lib/schema'
import { getBlogPost, getBlogPosts } from '@/lib/blog'

interface BlogPostPageProps {
  params: { slug: string }
}

function formatTitle(slug: string) {
  return slug
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

export function generateMetadata({ params }: BlogPostPageProps): Metadata {
  const post = getBlogPost(params.slug)
  const title = post ? post.title : formatTitle(params.slug)
  return {
    title,
    description: post?.excerpt ?? `${title} - PixConvert blog post`,
    alternates: {
      canonical: `https://pixconvert.net/blog/${params.slug}`,
    },
  }
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const post = getBlogPost(params.slug)
  if (!post) {
    notFound()
  }

  const title = post.title
  const pageUrl = `${ORG_URL}/blog/${params.slug}`

  return (
    <div className="container mx-auto px-4 py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: toJsonLd(
            articleSchema({
              headline: title,
              url: pageUrl,
              description: post.excerpt,
              datePublished: post.date,
              dateModified: post.updated ?? post.date,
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
              { name: 'Blog', url: `${ORG_URL}/blog` },
              { name: title, url: pageUrl },
            ])
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: toJsonLd(
            webPageSchema({
              name: title,
              url: pageUrl,
              description: `${title} - PixConvert blog post`,
            })
          ),
        }}
      />

      <article className="mx-auto max-w-3xl">
        <h1 className="mb-4 text-4xl font-bold">{title}</h1>
        <div className="mb-6 text-sm text-muted-foreground">
          {new Date(post.date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
          {post.updated ? (
            <span className="ml-2 text-muted-foreground">
              · Updated{' '}
              {new Date(post.updated).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </span>
          ) : null}
        </div>
        <div className="space-y-4 text-muted-foreground">
          {post.content.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </article>

      <div className="mx-auto mt-10 max-w-3xl">
        <Link href="/blog" className="text-primary hover:underline">
          Back to Blog
        </Link>
      </div>
    </div>
  )
}

export function generateStaticParams() {
  return getBlogPosts().map((post) => ({ slug: post.slug }))
}
