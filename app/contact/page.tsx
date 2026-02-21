import { Metadata } from 'next'
import { ORG_URL, toJsonLd, webPageSchema } from '@/lib/schema'

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Contact PixConvert for support, feedback, or partnerships.',
  alternates: {
    canonical: 'https://pixconvert.net/contact',
  },
}

export default function ContactPage() {
  const pageUrl = `${ORG_URL}/contact`
  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: toJsonLd(
            webPageSchema({
              name: 'Contact Us',
              url: pageUrl,
              description: 'Contact PixConvert for support, feedback, or partnerships.',
            })
          ),
        }}
      />
      <h1 className="mb-6 text-4xl font-bold">Contact Us</h1>
      <p className="mb-8 text-muted-foreground">
        We’re here to help. Reach out any time and we’ll get back to you as soon as possible.
      </p>

      <div className="rounded-lg border p-6 space-y-4">
        <div>
          <h2 className="text-lg font-semibold">Email</h2>
          <p className="text-muted-foreground">raj@ctrldigit.com</p>
        </div>
        <div>
          <h2 className="text-lg font-semibold">WhatsApp</h2>
          <p className="text-muted-foreground">+91 91365 8020</p>
        </div>
      </div>
    </div>
  )
}
