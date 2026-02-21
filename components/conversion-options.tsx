'use client'

import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Slider } from '@/components/ui/slider'
import { Switch } from '@/components/ui/switch'
import { Input } from '@/components/ui/input'
import { ConversionOptions } from '@/lib/types'
import { PRESETS } from '@/lib/config'
import { Button } from '@/components/ui/button'

interface ConversionOptionsProps {
  options: ConversionOptions
  onOptionsChange: (options: ConversionOptions) => void
  fromFormat: string
  toFormat: string
  className?: string
}

export function ConversionOptionsComponent({
  options,
  onOptionsChange,
  fromFormat,
  toFormat,
  className,
}: ConversionOptionsProps) {
  const handleQualityChange = (value: number[]) => {
    onOptionsChange({
      ...options,
      quality: value[0],
    })
  }

  const handleResizeChange = (field: 'width' | 'height', value: string) => {
    const numValue = value ? parseInt(value, 10) : undefined
    if (numValue && numValue > 0) {
      onOptionsChange({
        ...options,
        resize: {
          ...options.resize,
          keepAspectRatio: options.resize?.keepAspectRatio ?? true,
          [field]: numValue,
        },
      })
    } else if (value === '') {
      onOptionsChange({
        ...options,
        resize: {
          ...options.resize,
          keepAspectRatio: options.resize?.keepAspectRatio ?? true,
          [field]: undefined,
        },
      })
    }
  }

  const handleAspectRatioToggle = (checked: boolean) => {
    onOptionsChange({
      ...options,
      resize: {
        ...options.resize,
        keepAspectRatio: checked,
      },
    })
  }

  const handleMetadataToggle = (checked: boolean) => {
    onOptionsChange({
      ...options,
      stripMetadata: checked,
    })
  }

  const handleColorSpaceChange = (value: 'keep' | 'srgb') => {
    onOptionsChange({
      ...options,
      colorSpace: value,
    })
  }

  const applyPreset = (preset: typeof PRESETS[0]) => {
    onOptionsChange({
      ...options,
      ...preset.options,
    })
  }

  return (
    <div className={className}>
      <Card>
        <CardHeader>
          <CardTitle>Conversion Options</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Presets */}
          <div>
            <h4 className="mb-3 text-sm font-medium">Quick Presets</h4>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 sm:auto-rows-fr sm:min-w-0">
              {PRESETS.map((preset) => (
                <Button
                  key={preset.name}
                  variant="outline"
                  size="sm"
                  onClick={() => applyPreset(preset)}
                  className="h-full w-full flex-col items-start p-3 text-left min-w-0"
                >
                  <span className="font-medium leading-tight break-words">{preset.name}</span>
                  <span className="text-xs text-muted-foreground whitespace-normal break-words">
                    {preset.description}
                  </span>
                </Button>
              ))}
            </div>
          </div>

          {/* Quality */}
          {['jpg', 'webp', 'avif', 'mp4', 'avi'].includes(toFormat) && (
            <div>
              <div className="mb-3 flex items-center justify-between">
                <label className="text-sm font-medium">Quality</label>
                <span className="text-sm text-muted-foreground">
                  {options.quality}%
                </span>
              </div>
              <Slider
                value={[options.quality]}
                onValueChange={handleQualityChange}
                max={100}
                min={1}
                step={1}
                className="w-full"
              />
              <div className="mt-1 flex justify-between text-xs text-muted-foreground">
                <span>Smaller file</span>
                <span>Better quality</span>
              </div>
            </div>
          )}

          {/* Resize Options */}
          <div>
            <h4 className="mb-3 text-sm font-medium">Resize</h4>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="mb-2 block text-xs font-medium">
                  Width (px)
                </label>
                <Input
                  type="number"
                  value={options.resize?.width || ''}
                  onChange={(e) => handleResizeChange('width', e.target.value)}
                  placeholder="Auto"
                />
              </div>
              <div>
                <label className="mb-2 block text-xs font-medium">
                  Height (px)
                </label>
                <Input
                  type="number"
                  value={options.resize?.height || ''}
                  onChange={(e) => handleResizeChange('height', e.target.value)}
                  placeholder="Auto"
                />
              </div>
            </div>
            <div className="mt-3 flex items-center space-x-2">
              <Switch
                id="aspect-ratio"
                checked={options.resize?.keepAspectRatio ?? true}
                onCheckedChange={handleAspectRatioToggle}
              />
              <label
                htmlFor="aspect-ratio"
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                Keep aspect ratio
              </label>
            </div>
          </div>

          {/* Advanced Options */}
          <div className="space-y-4">
            <h4 className="text-sm font-medium">Advanced Options</h4>
            
            {/* Strip Metadata */}
            <div className="flex items-center justify-between">
              <div>
                <label className="text-sm font-medium">Remove metadata</label>
                <p className="text-xs text-muted-foreground">
                  Remove EXIF data and other metadata
                </p>
              </div>
              <Switch
                checked={options.stripMetadata}
                onCheckedChange={handleMetadataToggle}
              />
            </div>

            {/* Color Space */}
            <div>
              <label className="mb-2 block text-sm font-medium">
                Color Space
              </label>
              <div className="grid grid-cols-2 gap-2">
                <Button
                  variant={options.colorSpace === 'keep' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => handleColorSpaceChange('keep')}
                >
                  Keep Original
                </Button>
                <Button
                  variant={options.colorSpace === 'srgb' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => handleColorSpaceChange('srgb')}
                >
                  Convert to sRGB
                </Button>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                sRGB is recommended for web use
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
