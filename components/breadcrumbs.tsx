'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useMemo } from 'react'
import { TOOLS } from '@/lib/config'

type Crumb = { label: string; href?: string }

const toolLabelByRoute = new Map(TOOLS.map((tool) => [tool.route, tool.name]))

function toTitleCase(value: string) {
  return value
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ')
}

export function Breadcrumbs() {
  const pathname = usePathname() || '/'

  const crumbs = useMemo<Crumb[]>(() => {
    const items: Crumb[] = [{ label: 'Home', href: '/' }]

    if (pathname === '/') {
      return items
    }

    if (pathname.startsWith('/image-converters')) {
      items.push({ label: 'Image Converters', href: '/image-converters' })
      return items
    }

    if (pathname.startsWith('/blog')) {
      items.push({ label: 'Blog', href: '/blog' })
      const slug = pathname.split('/')[2]
      if (slug) {
        items.push({ label: toTitleCase(slug) })
      }
      return items
    }

    if (pathname.startsWith('/legal')) {
      items.push({ label: 'Legal' })
      const section = pathname.split('/')[2]
      if (section) {
        items.push({ label: toTitleCase(section) })
      }
      return items
    }

    const toolLabel = toolLabelByRoute.get(pathname)
    if (toolLabel) {
      items.push({ label: 'Image Converters', href: '/image-converters' })
      items.push({ label: toolLabel })
      return items
    }

    const segments = pathname.split('/').filter(Boolean)
    segments.forEach((segment, index) => {
      const href = `/${segments.slice(0, index + 1).join('/')}`
      const isLast = index === segments.length - 1
      items.push({ label: toTitleCase(segment), href: isLast ? undefined : href })
    })

    return items
  }, [pathname])

  return (
    <nav aria-label="Breadcrumb" className="border-b bg-muted/30">
      <div className="container mx-auto px-4 py-3">
        <ol className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          {crumbs.map((crumb, index) => (
            <li key={`${crumb.label}-${index}`} className="flex items-center gap-2">
              {crumb.href ? (
                <Link href={crumb.href} className="hover:text-foreground transition-colors">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-foreground">{crumb.label}</span>
              )}
              {index < crumbs.length - 1 && <span>/</span>}
            </li>
          ))}
        </ol>
      </div>
    </nav>
  )
}
