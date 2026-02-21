import Link from 'next/link'
import { Metadata } from 'next'
import {
  ORG_URL,
  breadcrumbSchema,
  toJsonLd,
  webPageSchema,
} from '@/lib/schema'
import { getBlogPosts } from '@/lib/blog'

export const metadata: Metadata = {
  title: 'Blog',
  description: 'PixConvert blog with tips and updates about image conversion.',
  alternates: {
    canonical: 'https://pixconvert.net/blog',
  },
}

export default function BlogPage() {
  const pageUrl = `${ORG_URL}/blog`
  const posts = getBlogPosts()
  return (
    <div className="container mx-auto px-4 py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: toJsonLd(
            breadcrumbSchema([
              { name: 'Home', url: `${ORG_URL}/` },
              { name: 'Blog', url: pageUrl },
            ])
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: toJsonLd(
            webPageSchema({
              name: 'Blog',
              url: pageUrl,
              description:
                'PixConvert blog with tips and updates about image conversion.',
            })
          ),
        }}
      />

      <div className="mx-auto max-w-3xl text-center">
        <h1 className="mb-4 text-4xl font-bold">Blog</h1>
        <p className="mb-10 text-muted-foreground">
          Tips, updates, and guides for image conversion.
        </p>
      </div>

      <div className="mx-auto max-w-5xl">
        {posts.length === 0 ? (
          <div className="rounded-lg border p-6 text-center text-muted-foreground">
            No posts yet. Check back soon.
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {posts.map((post) => (
              <article key={post.slug} className="rounded-lg border p-6">
                <div className="text-sm text-muted-foreground">
                  {new Date(post.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </div>
                <h2 className="mt-2 text-2xl font-semibold">
                  <Link href={`/blog/${post.slug}`} className="hover:underline">
                    {post.title}
                  </Link>
                </h2>
                <p className="mt-3 text-muted-foreground">{post.excerpt}</p>
                <div className="mt-4">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-sm font-medium text-primary hover:underline"
                  >
                    Read more
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}

        <div className="mt-10 text-center">
          <Link href="/" className="text-primary hover:underline">
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  )
}
