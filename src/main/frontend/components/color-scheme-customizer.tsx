"use client"

import * as React from "react"
import {Button} from "@/components/ui/button"
import {Input} from "@/components/ui/input"
import {Label} from "@/components/ui/label"
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card"
import {useColorScheme} from "@/hooks/use-color-scheme"
import {ColorPicker} from "@/components/color-picker"

interface ColorSchemeCustomizerProps {
  onClose: () => void
}

export function ColorSchemeCustomizer({onClose}: ColorSchemeCustomizerProps) {
  const {currentScheme, createScheme} = useColorScheme()
  const [schemeName, setSchemeName] = React.useState("")
  const [colors, setColors] = React.useState({
    primary: currentScheme?.colors.primary || "#009639",
    secondary: currentScheme?.colors.secondary || "#f1f5f9",
    accent: currentScheme?.colors.accent || "#f1f5f9",
    background: currentScheme?.colors.background || "#ffffff",
    foreground: currentScheme?.colors.foreground || "#0f172a",
    muted: currentScheme?.colors.muted || "#f1f5f9",
    border: currentScheme?.colors.border || "#e2e8f0",
    destructive: currentScheme?.colors.destructive || "#ef4444",
  })

  const colorDefinitions = [
    {key: "primary", label: "Primary", description: "Main brand color"},
    {key: "secondary", label: "Secondary", description: "Secondary elements"},
    {key: "accent", label: "Accent", description: "Accent elements"},
    {key: "background", label: "Background", description: "Page background"},
    {key: "foreground", label: "Foreground", description: "Text color"},
    {key: "muted", label: "Muted", description: "Muted elements"},
    {key: "border", label: "Border", description: "Border color"},
    {key: "destructive", label: "Destructive", description: "Error/danger color"},
  ]

  const handleColorChange = (key: string, color: string) => {
    setColors((prev) => ({...prev, [key]: color}))
  }

  const handleSave = () => {
    if (!schemeName.trim()) return

    createScheme({
      name: schemeName,
      colors,
    })

    onClose()
  }

  const handlePreview = () => {
    // Apply colors temporarily for preview
    const root = document.documentElement
    Object.entries(colors).forEach(([key, value]) => {
      const hsl = hexToHsl(value)
      root.style.setProperty(`--${key}`, hsl)
    })
  }

  const hexToHsl = (hex: string) => {
    const r = Number.parseInt(hex.slice(1, 3), 16) / 255
    const g = Number.parseInt(hex.slice(3, 5), 16) / 255
    const b = Number.parseInt(hex.slice(5, 7), 16) / 255

    const max = Math.max(r, g, b)
    const min = Math.min(r, g, b)
    let h = 0
    let s = 0
    const l = (max + min) / 2

    if (max !== min) {
      const d = max - min
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
      switch (max) {
        case r:
          h = (g - b) / d + (g < b ? 6 : 0)
          break
        case g:
          h = (b - r) / d + 2
          break
        case b:
          h = (r - g) / d + 4
          break
      }
      h /= 6
    }

    return `${Math.round(h * 360)} ${Math.round(s * 100)}% ${Math.round(l * 100)}%`
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="scheme-name">Scheme Name</Label>
        <Input
          id="scheme-name"
          value={schemeName}
          onChange={(e) => setSchemeName(e.target.value)}
          placeholder="My Custom Scheme"
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {colorDefinitions.map((colorDef) => (
          <Card key={colorDef.key}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">{colorDef.label}</CardTitle>
              <CardDescription className="text-xs">{colorDef.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <ColorPicker
                color={colors[colorDef.key as keyof typeof colors]}
                onChange={(color) => handleColorChange(colorDef.key, color)}
              />
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Preview</CardTitle>
          <CardDescription className="text-xs">See how your color scheme looks</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div
              className="p-4 rounded-md border"
              style={{
                backgroundColor: colors.background,
                color: colors.foreground,
                borderColor: colors.border,
              }}
            >
              <div className="space-y-2">
                <div
                  className="px-3 py-1 rounded text-white text-sm font-medium"
                  style={{backgroundColor: colors.primary}}
                >
                  Primary Button
                </div>
                <div
                  className="px-3 py-1 rounded text-sm"
                  style={{
                    backgroundColor: colors.secondary,
                    color: colors.foreground,
                  }}
                >
                  Secondary Element
                </div>
                <div
                  className="px-3 py-1 rounded text-sm"
                  style={{
                    backgroundColor: colors.muted,
                    color: colors.foreground,
                  }}
                >
                  Muted Element
                </div>
              </div>
            </div>
            <Button variant="outline" onClick={handlePreview} className="w-full">
              Preview on Page
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end gap-2">
        <Button variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button onClick={handleSave} disabled={!schemeName.trim()}>
          Save Scheme
        </Button>
      </div>
    </div>
  )
}
