import { Metadata } from 'next'
import { ORG_URL, toJsonLd, webPageSchema } from '@/lib/schema'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy policy for PixConvert - Learn how we protect your privacy and data.',
  robots: {
    index: true,
    follow: true,
  },
}

export default function PrivacyPage() {
  const pageUrl = `${ORG_URL}/legal/privacy`
  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: toJsonLd(
            webPageSchema({
              name: 'Privacy Policy',
              url: pageUrl,
              description: 'Privacy policy for PixConvert.',
            })
          ),
        }}
      />
      <h1 className="mb-8 text-4xl font-bold">Privacy Policy</h1>
      <div className="prose prose-lg dark:prose-invert max-w-none">
        <p className="text-muted-foreground mb-8">
          Last updated: {new Date().toLocaleDateString()}
        </p>

        <section className="mb-8">
          <h2 className="mb-4 text-2xl font-semibold">Our Commitment to Privacy</h2>
          <p className="mb-4 text-muted-foreground">
            At PixConvert, we are committed to protecting your privacy. This Privacy Policy explains 
            how we handle your information when you use our image conversion services.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="mb-4 text-2xl font-semibold">No Data Collection</h2>
          <p className="mb-4 text-muted-foreground">
            <strong>Your images are never uploaded to our servers.</strong> All image processing 
            happens entirely in your browser using client-side technology. This means:
          </p>
          <ul className="mb-4 ml-6 list-disc text-muted-foreground">
            <li>Your images never leave your device</li>
            <li>We cannot see, access, or store your images</li>
            <li>No personal data is collected during the conversion process</li>
            <li>Your privacy is completely protected</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="mb-4 text-2xl font-semibold">Information We May Collect</h2>
          <p className="mb-4 text-muted-foreground">
            The only information we may collect is:
          </p>
          <ul className="mb-4 ml-6 list-disc text-muted-foreground">
            <li>Basic website analytics (anonymous usage statistics)</li>
            <li>Error logs for debugging purposes (no personal information)</li>
            <li>Browser information for compatibility purposes</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="mb-4 text-2xl font-semibold">Cookies and Local Storage</h2>
          <p className="mb-4 text-muted-foreground">
            We may use cookies and local storage for:
          </p>
          <ul className="mb-4 ml-6 list-disc text-muted-foreground">
            <li>Remembering your theme preference (dark/light mode)</li>
            <li>Storing conversion settings for convenience</li>
            <li>Improving website performance</li>
          </ul>
          <p className="mb-4 text-muted-foreground">
            These are stored locally on your device and are not transmitted to our servers.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="mb-4 text-2xl font-semibold">Third-Party Services</h2>
          <p className="mb-4 text-muted-foreground">
            We may use third-party services for:
          </p>
          <ul className="mb-4 ml-6 list-disc text-muted-foreground">
            <li>Website analytics (anonymous usage data only)</li>
            <li>Content delivery networks for faster loading</li>
            <li>Error monitoring and debugging</li>
          </ul>
          <p className="mb-4 text-muted-foreground">
            These services do not have access to your images or personal data.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="mb-4 text-2xl font-semibold">Data Security</h2>
          <p className="mb-4 text-muted-foreground">
            Since all image processing happens in your browser, your images are never 
            transmitted over the internet to our servers. This provides the highest 
            level of security and privacy protection possible.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="mb-4 text-2xl font-semibold">Your Rights</h2>
          <p className="mb-4 text-muted-foreground">
            You have the right to:
          </p>
          <ul className="mb-4 ml-6 list-disc text-muted-foreground">
            <li>Use our service without providing any personal information</li>
            <li>Clear your browser data at any time</li>
            <li>Disable cookies in your browser settings</li>
            <li>Contact us with any privacy concerns</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="mb-4 text-2xl font-semibold">Children's Privacy</h2>
          <p className="mb-4 text-muted-foreground">
            Our service is safe for users of all ages. Since we don't collect personal 
            information, there are no special privacy considerations for children.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="mb-4 text-2xl font-semibold">Changes to This Policy</h2>
          <p className="mb-4 text-muted-foreground">
            We may update this Privacy Policy from time to time. Any changes will be 
            posted on this page with an updated revision date.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="mb-4 text-2xl font-semibold">Contact Us</h2>
          <p className="mb-4 text-muted-foreground">
            If you have any questions about this Privacy Policy, please contact us at:
          </p>
          <p className="mb-4 text-muted-foreground">
            Email: privacy@pixconvert.com
          </p>
        </section>
      </div>
    </div>
  )
}
