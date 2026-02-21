import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { ToolsSearch } from '@/components/tools-search'
import { TOOLS } from '@/lib/config'
import { getBlogPosts } from '@/lib/blog'
import { 
  ORG_URL,
  breadcrumbSchema,
  organizationSchema,
  searchActionSchema,
  toJsonLd,
  webPageSchema,
  webSiteSchema,
} from '@/lib/schema'
import { 
  Image as ImageIcon, 
  Shield, 
  Zap, 
  Download,
  ArrowRight,
  Globe
} from 'lucide-react'

export default function HomePage() {
  const homeUrl = `${ORG_URL}/`
  const blogPosts = getBlogPosts().slice(0, 3)
  return (
    <div className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: toJsonLd(webSiteSchema()),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: toJsonLd(organizationSchema()),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: toJsonLd(searchActionSchema()),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: toJsonLd(
            webPageSchema({
              name: 'PixConvert',
              url: homeUrl,
              description:
                'Convert images instantly in your browser with privacy-first tools and no uploads required.',
            })
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: toJsonLd(
            breadcrumbSchema([
              { name: 'Home', url: homeUrl },
            ])
          ),
        }}
      />
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-blue-950 dark:to-indigo-900">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="mb-6 text-5xl font-bold tracking-tight md:text-6xl">
              Free Image Converter
              <span className="block text-blue-600 dark:text-blue-400">
                Private, Fast, No Upload
              </span>
            </h1>
            <p className="mb-8 text-xl text-muted-foreground">
              Convert images instantly in your browser. JPG, PNG, WEBP, AVIF, GIF, BMP, HEIC, HEIF, TIFF, PDF, MP4, and AVI conversions. 
              No uploads, completely private, 100% free.
            </p>
            
            {/* Trust Signals */}
            <div className="mb-8 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-green-500" />
                <span>100% Private</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="h-4 w-4 text-blue-500" />
                <span>Instant Conversion</span>
              </div>
              <div className="flex items-center gap-2">
                <ImageIcon className="h-4 w-4 text-purple-500" />
                <span>No Upload Required</span>
              </div>
            </div>

            <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Button size="lg" asChild>
                <Link href="/jpg-to-png">
                  Start Converting
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="#tools">Explore Tools</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Upload Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="mb-4 text-3xl font-bold">Quick Upload</h2>
            <p className="mb-8 text-muted-foreground">
              Upload images and we'll automatically route you to the best converter
            </p>
            
            <Card className="border-2 border-dashed border-muted-foreground/25 hover:border-primary/50 transition-colors">
              <CardContent className="flex flex-col items-center justify-center p-12">
                <div className="mb-4 rounded-full bg-primary/10 p-4">
                  <Download className="h-8 w-8 text-primary" />
                </div>
                <h3 className="mb-2 text-lg font-semibold">Drag & Drop Images Here</h3>
                <p className="mb-4 text-sm text-muted-foreground">
                  Or click to select files (JPG, PNG, WEBP, AVIF, GIF, BMP, HEIC, HEIF, TIFF, PDF, MP4, AVI supported)
                </p>
                <Button variant="outline">
                  <ImageIcon className="mr-2 h-4 w-4" />
                  Choose Files
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Tools Section */}
      <section id="tools" className="bg-muted/50 py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="mb-4 text-3xl font-bold">Choose Your Converter</h2>
            <p className="mb-12 text-muted-foreground">
              Professional {TOOLS.length}&#43; image conversion tools that work entirely in your browser
            </p>
            
            <ToolsSearch tools={TOOLS} />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="mb-4 text-3xl font-bold">Why Choose PixConvert?</h2>
            <p className="mb-12 text-muted-foreground">
              The most trusted image conversion platform with privacy-first approach
            </p>
            
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              <div className="text-center">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-green-600">
                  <Shield className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">100% Private</h3>
                <p className="text-muted-foreground">
                  All processing happens in your browser. Your images never leave your device.
                </p>
              </div>
              
              <div className="text-center">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                  <Zap className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">Lightning Fast</h3>
                <p className="text-muted-foreground">
                  Convert images instantly using advanced WebAssembly technology.
                </p>
              </div>
              
              <div className="text-center">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-purple-100 text-purple-600">
                  <Globe className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">No Upload Required</h3>
                <p className="text-muted-foreground">
                  Works entirely offline. No need to upload files to external servers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="bg-muted/50 py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="mb-4 text-3xl font-bold">Latest from the Blog</h2>
            <p className="mb-10 text-muted-foreground">
              Practical guides and tips to help you get the most out of image conversions.
            </p>
          </div>
          <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
            {blogPosts.map((post) => (
              <Card key={post.slug} className="h-full">
                <CardContent className="flex h-full flex-col p-6">
                  <div className="text-xs text-muted-foreground">
                    {new Date(post.date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </div>
                  <h3 className="mt-2 text-lg font-semibold">{post.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {post.excerpt}
                  </p>
                  <div className="mt-4">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="text-sm font-medium text-primary hover:underline"
                    >
                      Read more
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button variant="outline" asChild>
              <Link href="/blog">View all blog posts</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-muted/50 py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              <div className="text-center">
                <div className="mb-2 text-4xl font-bold text-primary">1M+</div>
                <div className="text-muted-foreground">Images Converted</div>
              </div>
              <div className="text-center">
                <div className="mb-2 text-4xl font-bold text-primary">50+</div>
                <div className="text-muted-foreground">Countries Served</div>
              </div>
              <div className="text-center">
                <div className="mb-2 text-4xl font-bold text-primary">99.9%</div>
                <div className="text-muted-foreground">Uptime</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-8 text-center text-3xl font-bold">Frequently Asked Questions</h2>
            
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-lg border p-6">
                <h3 className="mb-2 text-lg font-semibold">Is PixConvert really free?</h3>
                <p className="text-muted-foreground">
                  Yes! PixConvert is completely free to use with no hidden costs, watermarks, or limitations.
                </p>
              </div>
              
              <div className="rounded-lg border p-6">
                <h3 className="mb-2 text-lg font-semibold">Are my images safe?</h3>
                <p className="text-muted-foreground">
                  Absolutely. All image processing happens in your browser. Your files never leave your device.
                </p>
              </div>
              
              <div className="rounded-lg border p-6">
                <h3 className="mb-2 text-lg font-semibold">What formats are supported?</h3>
                <p className="text-muted-foreground">
                  We support JPG, PNG, WEBP, AVIF, GIF, BMP, HEIC, HEIF, TIFF, PDF, MP4, and AVI formats. You can convert between supported formats instantly.
                </p>
              </div>
              
              <div className="rounded-lg border p-6">
                <h3 className="mb-2 text-lg font-semibold">Can I convert multiple files?</h3>
                <p className="text-muted-foreground">
                  Yes! Upload up to 20 files at once and convert them all in batch. Download individually or as a ZIP.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary py-16 text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="mb-4 text-3xl font-bold">Ready to Convert Your Images?</h2>
            <p className="mb-8 text-primary-foreground/80">
              Join millions of users who trust PixConvert for their image conversion needs.
            </p>
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/jpg-to-png">
                  Start Converting Now
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary-foreground/40 bg-transparent text-primary-foreground hover:bg-primary-foreground/15"
                asChild
              >
                <Link href="#tools">Explore All Tools</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
