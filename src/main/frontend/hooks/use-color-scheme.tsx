"use client"

import * as React from "react"

interface ColorScheme {
  id: string
  name: string
  colors: {
    primary: string
    secondary: string
    accent: string
    background: string
    foreground: string
    muted: string
    border: string
    destructive: string
  }
}

const defaultSchemes: ColorScheme[] = [
  {
    id: "default",
    name: "Default",
    colors: {
      primary: "#009639",
      secondary: "#f1f5f9",
      accent: "#f1f5f9",
      background: "#ffffff",
      foreground: "#0f172a",
      muted: "#f1f5f9",
      border: "#e2e8f0",
      destructive: "#ef4444",
    },
  },
  {
    id: "blue",
    name: "Ocean Blue",
    colors: {
      primary: "#0ea5e9",
      secondary: "#f0f9ff",
      accent: "#e0f2fe",
      background: "#ffffff",
      foreground: "#0f172a",
      muted: "#f8fafc",
      border: "#e2e8f0",
      destructive: "#ef4444",
    },
  },
  {
    id: "purple",
    name: "Royal Purple",
    colors: {
      primary: "#8b5cf6",
      secondary: "#faf5ff",
      accent: "#f3e8ff",
      background: "#ffffff",
      foreground: "#0f172a",
      muted: "#f8fafc",
      border: "#e2e8f0",
      destructive: "#ef4444",
    },
  },
  {
    id: "dark",
    name: "Dark Mode",
    colors: {
      primary: "#009639",
      secondary: "#1e293b",
      accent: "#334155",
      background: "#0f172a",
      foreground: "#f8fafc",
      muted: "#1e293b",
      border: "#334155",
      destructive: "#ef4444",
    },
  },
]

interface ColorSchemeContextType {
  currentScheme: ColorScheme | null
  schemes: ColorScheme[]
  setScheme: (id: string) => void
  createScheme: (scheme: Omit<ColorScheme, "id">) => void
  exportScheme: (scheme: ColorScheme) => void
  importScheme: (scheme: ColorScheme) => void
}

const ColorSchemeContext = React.createContext<ColorSchemeContextType | undefined>(undefined)

export function ColorSchemeProvider({children}: { children: React.ReactNode }) {
  const [schemes, setSchemes] = React.useState<ColorScheme[]>(defaultSchemes)
  const [currentSchemeId, setCurrentSchemeId] = React.useState("default")

  const currentScheme = schemes.find((s) => s.id === currentSchemeId) || schemes[0]

  React.useEffect(() => {
    // Load saved schemes from localStorage
    const savedSchemes = localStorage.getItem("color-schemes")
    if (savedSchemes) {
      try {
        const parsed = JSON.parse(savedSchemes)
        setSchemes([...defaultSchemes, ...parsed])
      } catch (error) {
        console.error("Failed to load saved color schemes:", error)
      }
    }

    // Load current scheme
    const savedCurrentScheme = localStorage.getItem("current-color-scheme")
    if (savedCurrentScheme) {
      setCurrentSchemeId(savedCurrentScheme)
    }
  }, [])

  React.useEffect(() => {
    // Apply current color scheme to CSS variables
    if (currentScheme) {
      const root = document.documentElement
      Object.entries(currentScheme.colors).forEach(([key, value]) => {
        const hsl = hexToHsl(value)
        root.style.setProperty(`--${key}`, hsl)
      })
    }
  }, [currentScheme])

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

  const setScheme = (id: string) => {
    setCurrentSchemeId(id)
    localStorage.setItem("current-color-scheme", id)
  }

  const createScheme = (schemeData: Omit<ColorScheme, "id">) => {
    const newScheme: ColorScheme = {
      ...schemeData,
      id: `custom-${Date.now()}`,
    }

    const customSchemes = schemes.filter((s) => !defaultSchemes.find((ds) => ds.id === s.id))
    const updatedCustomSchemes = [...customSchemes, newScheme]

    setSchemes([...defaultSchemes, ...updatedCustomSchemes])
    localStorage.setItem("color-schemes", JSON.stringify(updatedCustomSchemes))
    setScheme(newScheme.id)
  }

  const exportScheme = (scheme: ColorScheme) => {
    const dataStr = JSON.stringify(scheme, null, 2)
    const dataBlob = new Blob([dataStr], {type: "application/json"})
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement("a")
    link.href = url
    link.download = `${scheme.name.toLowerCase().replace(/\s+/g, "-")}-color-scheme.json`
    link.click()
    URL.revokeObjectURL(url)
  }

  const importScheme = (scheme: ColorScheme) => {
    const importedScheme: ColorScheme = {
      ...scheme,
      id: `imported-${Date.now()}`,
    }

    const customSchemes = schemes.filter((s) => !defaultSchemes.find((ds) => ds.id === s.id))
    const updatedCustomSchemes = [...customSchemes, importedScheme]

    setSchemes([...defaultSchemes, ...updatedCustomSchemes])
    localStorage.setItem("color-schemes", JSON.stringify(updatedCustomSchemes))
    setScheme(importedScheme.id)
  }

  return (
    <ColorSchemeContext.Provider
      value={{
        currentScheme,
        schemes,
        setScheme,
        createScheme,
        exportScheme,
        importScheme,
      }}
    >
      {children}
    </ColorSchemeContext.Provider>
  )
}

export function useColorScheme() {
  const context = React.useContext(ColorSchemeContext)
  if (context === undefined) {
    throw new Error("useColorScheme must be used within a ColorSchemeProvider")
  }
  return context
}
