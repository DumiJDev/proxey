"use client"

import type {ThemeProviderProps} from "next-themes"
import {ThemeProvider as NextThemesProvider} from "next-themes"
import {ColorSchemeProvider} from "@/hooks/use-color-scheme"

interface ExtendedThemeProviderProps extends ThemeProviderProps {
  enableColorCustomization?: boolean
}

export function ThemeProvider({children, enableColorCustomization = false, ...props}: ExtendedThemeProviderProps) {
  if (enableColorCustomization) {
    return (
      <NextThemesProvider {...props}>
        <ColorSchemeProvider>{children}</ColorSchemeProvider>
      </NextThemesProvider>
    )
  }

  return <NextThemesProvider {...props}>{children}</NextThemesProvider>
}
