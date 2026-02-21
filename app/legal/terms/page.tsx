import { Metadata } from 'next'
import { ORG_URL, toJsonLd, webPageSchema } from '@/lib/schema'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Terms of service for PixConvert - Learn about the terms and conditions for using our image conversion service.',
  robots: {
    index: true,
    follow: true,
  },
}

export default function TermsPage() {
  const pageUrl = `${ORG_URL}/legal/terms`
  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: toJsonLd(
            webPageSchema({
              name: 'Terms of Service',
              url: pageUrl,
              description: 'Terms of service for PixConvert.',
            })
          ),
        }}
      />
      <h1 className="mb-8 text-4xl font-bold">Terms of Service</h1>
      <div className="prose prose-lg dark:prose-invert max-w-none">
        <p className="text-muted-foreground mb-8">
          Last updated: {new Date().toLocaleDateString()}
        </p>

        <section className="mb-8">
          <h2 className="mb-4 text-2xl font-semibold">Acceptance of Terms</h2>
          <p className="mb-4 text-muted-foreground">
            By accessing and using PixConvert, you accept and agree to be bound by the 
            terms and provision of this agreement. If you do not agree to abide by the 
            above, please do not use this service.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="mb-4 text-2xl font-semibold">Description of Service</h2>
          <p className="mb-4 text-muted-foreground">
            PixConvert is a free, browser-based image conversion service that allows 
            users to convert images between different formats (JPG, PNG, WEBP, AVIF, GIF, BMP, HEIC, HEIF, TIFF, PDF, MP4, AVI). All 
            processing happens locally in your browser - no images are uploaded to our servers.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="mb-4 text-2xl font-semibold">Free Service</h2>
          <p className="mb-4 text-muted-foreground">
            PixConvert is provided free of charge. There are no hidden fees, subscription 
            costs, or premium features. All conversion tools are available to all users 
            without limitations.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="mb-4 text-2xl font-semibold">User Responsibilities</h2>
          <p className="mb-4 text-muted-foreground">
            As a user of PixConvert, you agree to:
          </p>
          <ul className="mb-4 ml-6 list-disc text-muted-foreground">
            <li>Use the service only for legal and legitimate purposes</li>
            <li>Not attempt to reverse engineer or modify the service</li>
            <li>Not use the service for any unlawful or prohibited activities</li>
            <li>Respect intellectual property rights of others</li>
            <li>Not upload malicious files or attempt to harm the service</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="mb-4 text-2xl font-semibold">Privacy and Data Protection</h2>
          <p className="mb-4 text-muted-foreground">
            Your privacy is our priority. All image processing happens in your browser, 
            which means:
          </p>
          <ul className="mb-4 ml-6 list-disc text-muted-foreground">
            <li>Your images never leave your device</li>
            <li>We cannot access, store, or view your images</li>
            <li>No personal data is collected during conversion</li>
          </ul>
          <p className="mb-4 text-muted-foreground">
            Please review our Privacy Policy for complete details.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="mb-4 text-2xl font-semibold">Service Availability</h2>
          <p className="mb-4 text-muted-foreground">
            While we strive to maintain high availability, PixConvert is provided on an 
            "as is" basis. We do not guarantee:
          </p>
          <ul className="mb-4 ml-6 list-disc text-muted-foreground">
            <li>Uninterrupted service availability</li>
            <li>Error-free operation</li>
            <li>Compatibility with all devices or browsers</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="mb-4 text-2xl font-semibold">Limitation of Liability</h2>
          <p className="mb-4 text-muted-foreground">
            To the maximum extent permitted by law, PixConvert and its operators shall 
            not be liable for any indirect, incidental, special, consequential, or 
            punitive damages, including but not limited to:
          </p>
          <ul className="mb-4 ml-6 list-disc text-muted-foreground">
            <li>Loss of data or images</li>
            <li>Loss of profits or business opportunities</li>
            <li>Service interruptions or downtime</li>
            <li>Browser compatibility issues</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="mb-4 text-2xl font-semibold">Intellectual Property</h2>
          <p className="mb-4 text-muted-foreground">
            The PixConvert service, including its design, code, and functionality, is 
            protected by intellectual property laws. Users retain all rights to their 
            original images and converted images.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="mb-4 text-2xl font-semibold">Prohibited Uses</h2>
          <p className="mb-4 text-muted-foreground">
            You may not use PixConvert for:
          </p>
          <ul className="mb-4 ml-6 list-disc text-muted-foreground">
            <li>Converting copyrighted material without permission</li>
            <li>Processing illegal or harmful content</li>
            <li>Attempting to overload or disrupt the service</li>
            <li>Commercial resale of the service</li>
            <li>Any activity that violates applicable laws</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="mb-4 text-2xl font-semibold">Termination</h2>
          <p className="mb-4 text-muted-foreground">
            We reserve the right to terminate or suspend access to our service 
            immediately, without prior notice, for conduct that we believe violates 
            these Terms of Service or is harmful to other users or our service.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="mb-4 text-2xl font-semibold">Changes to Terms</h2>
          <p className="mb-4 text-muted-foreground">
            We reserve the right to modify these terms at any time. Changes will be 
            effective immediately upon posting. Your continued use of the service 
            constitutes acceptance of any modifications.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="mb-4 text-2xl font-semibold">Governing Law</h2>
          <p className="mb-4 text-muted-foreground">
            These terms shall be governed by and construed in accordance with the laws 
            of the jurisdiction where PixConvert operates, without regard to conflict 
            of law principles.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="mb-4 text-2xl font-semibold">Contact Information</h2>
          <p className="mb-4 text-muted-foreground">
            If you have any questions about these Terms of Service, please contact us at:
          </p>
          <p className="mb-4 text-muted-foreground">
            Email: legal@pixconvert.com
          </p>
        </section>
      </div>
    </div>
  )
}
