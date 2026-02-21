export type BlogPost = {
  slug: string
  title: string
  excerpt: string
  date: string
  updated?: string
  tags?: string[]
  content: string[]
}

const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'jpg-vs-png-when-to-use',
    title: 'JPG vs PNG: When to Use Each',
    excerpt:
      'Learn the key differences between JPG and PNG so you can pick the right format for photos, graphics, and web assets.',
    date: '2026-02-10',
    tags: ['jpg', 'png', 'image-formats'],
    content: [
      'JPG and PNG are two of the most common image formats, but they serve different purposes. JPG uses lossy compression, which makes file sizes smaller but can introduce artifacts if you compress too much. PNG uses lossless compression, so it preserves sharp edges and text without quality loss.',
      'Use JPG for photos and gradients where a small file size matters more than perfect pixel fidelity. Use PNG for logos, UI elements, screenshots, or any graphics that need crisp edges and transparency.',
      'If you are not sure, a quick test is to export both and compare size versus quality. For web use, JPG is often the best balance for photos, while PNG is better for graphics and transparency.',
    ],
  },
  {
    slug: 'privacy-first-image-conversion',
    title: 'Privacy-First Image Conversion: How PixConvert Works',
    excerpt:
      'PixConvert processes files in your browser so images never leave your device. Here is how client-side conversion keeps your data private.',
    date: '2026-02-12',
    tags: ['privacy', 'security', 'browser'],
    content: [
      'PixConvert performs conversions directly in your browser using modern web APIs and WebAssembly. That means your files are never uploaded to a server and never stored remotely.',
      'Client-side processing also makes conversions fast and reliable, because the work happens on your device. This is ideal for sensitive images, private documents, and teams with strict security requirements.',
      'If you prefer maximum privacy, you can use PixConvert offline after the page loads, because the conversion logic is already in the browser.',
    ],
  },
  {
    slug: 'best-settings-for-webp-and-avif',
    title: 'Best Settings for WebP and AVIF Exports',
    excerpt:
      'Get smaller file sizes without losing visual quality. These practical guidelines help you choose the right quality settings for WebP and AVIF.',
    date: '2026-02-15',
    tags: ['webp', 'avif', 'optimization'],
    content: [
      'WebP and AVIF are excellent choices for reducing file size while keeping strong visual quality. The key is to find a balance between size and clarity for each use case.',
      'For most photos, a quality setting between 70 and 80 is a good starting point. For product images or hero banners, you might raise it to 85 or 90 if you need extra clarity.',
      'For UI graphics and icons, consider PNG or a higher-quality WebP export to avoid artifacts around sharp edges. Always preview the result at the exact size it will be displayed.',
    ],
  },
]

export function getBlogPosts() {
  return [...BLOG_POSTS].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  )
}

export function getBlogPost(slug: string) {
  return BLOG_POSTS.find((post) => post.slug === slug)
}
