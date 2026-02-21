import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'
import { Toaster } from '@/components/ui/toaster'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Breadcrumbs } from '@/components/breadcrumbs'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    default: 'PixConvert - Free Image Converter (Private, Fast, No Upload)',
    template: '%s | PixConvert',
  },
  description: 'Convert images instantly in your browser. JPG to PNG, PNG to WEBP, JPG to WEBP. No uploads, completely private, 100% free.',
  keywords: [
    'image converter',
    'jpg to png',
    'png to webp',
    'jpg to webp',
    'free image converter',
    'privacy',
    'browser converter',
    'no upload',
  ],
  authors: [{ name: 'PixConvert' }],
  creator: 'PixConvert',
  publisher: 'PixConvert',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://pixconvert.net',
    siteName: 'PixConvert',
    title: 'PixConvert - Free Image Converter (Private, Fast, No Upload)',
    description: 'Convert images instantly in your browser. No uploads, completely private, 100% free.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'PixConvert - Free Image Converter',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PixConvert - Free Image Converter (Private, Fast, No Upload)',
    description: 'Convert images instantly in your browser. No uploads, completely private, 100% free.',
    images: ['/og-image.png'],
  },
  verification: {
    google: 'your-google-verification-code',
  },
  alternates: {
    canonical: 'https://pixconvert.net',
  },
  metadataBase: new URL('https://pixconvert.net'),
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head />
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Header />
          <main>
            <Breadcrumbs />
            {children}
          </main>
          <Footer />
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}
