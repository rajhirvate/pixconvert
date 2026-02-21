'use client'

import React, { useMemo, useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { ToolConfig } from '@/lib/types'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Image as ImageIcon, ArrowRight } from 'lucide-react'

interface ToolsSearchProps {
  tools: ToolConfig[]
}

export function ToolsSearch({ tools }: ToolsSearchProps) {
  const searchParams = useSearchParams()
  const [fromFormat, setFromFormat] = useState('all')
  const [toFormat, setToFormat] = useState('all')
  const searchQuery = (searchParams.get('q') || '').trim().toLowerCase()

  const allFormats = useMemo(() => {
    const formats = new Set<string>()
    tools.forEach((tool) => {
      formats.add(tool.fromFormat)
      formats.add(tool.toFormat)
    })
    return Array.from(formats).sort()
  }, [tools])

  const availableToFormats = useMemo(() => {
    if (fromFormat === 'all') {
      return allFormats
    }
    const formats = new Set<string>()
    tools
      .filter((tool) => tool.fromFormat === fromFormat)
      .forEach((tool) => formats.add(tool.toFormat))
    return Array.from(formats).sort()
  }, [allFormats, fromFormat, tools])

  useEffect(() => {
    if (toFormat !== 'all' && !availableToFormats.includes(toFormat)) {
      setToFormat('all')
    }
  }, [availableToFormats, toFormat])

  const filteredTools = useMemo(() => {
    const tokens = searchQuery ? searchQuery.split(/\s+/) : []
    return tools.filter((tool) => {
      if (fromFormat !== 'all' && tool.fromFormat !== fromFormat) {
        return false
      }
      if (toFormat !== 'all' && tool.toFormat !== toFormat) {
        return false
      }
      if (tokens.length === 0) {
        return true
      }
      const searchText = [
        tool.name,
        tool.description,
        tool.fromFormat,
        tool.toFormat,
        `${tool.fromFormat} to ${tool.toFormat}`,
      ]
        .join(' ')
        .toLowerCase()
      return tokens.every((token) => searchText.includes(token))
    })
  }, [fromFormat, searchQuery, toFormat, tools])

  return (
    <div className="space-y-6">
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-3">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr,1fr,auto] lg:items-center">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium" htmlFor="from-format">
              From
            </label>
            <select
              id="from-format"
              value={fromFormat}
              onChange={(event) => setFromFormat(event.target.value)}
              className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <option value="all">All formats</option>
              {allFormats.map((format) => (
                <option key={format} value={format}>
                  {format.toUpperCase()}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium" htmlFor="to-format">
              To
            </label>
            <select
              id="to-format"
              value={toFormat}
              onChange={(event) => setToFormat(event.target.value)}
              className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <option value="all">All formats</option>
              {availableToFormats.map((format) => (
                <option key={format} value={format}>
                  {format.toUpperCase()}
                </option>
              ))}
            </select>
          </div>

        </div>
      </div>

      {filteredTools.length === 0 ? (
        <Card>
          <CardContent className="p-6 text-sm text-muted-foreground">
            No converters match that search yet. Try another format or check the full list.
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {filteredTools.map((tool) => (
            <Card key={tool.id} className="group hover:shadow-lg transition-all duration-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <div className="rounded-lg bg-primary/10 p-2">
                    <ImageIcon className="h-6 w-6 text-primary" />
                  </div>
                  {tool.name}
                </CardTitle>
                <CardDescription>{tool.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-4 flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Format</span>
                  <span className="font-medium">
                    {tool.fromFormat.toUpperCase()} → {tool.toFormat.toUpperCase()}
                  </span>
                </div>
                <Button asChild className="w-full group-hover:bg-primary/90">
                  <Link href={tool.route}>
                    Convert Now
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
