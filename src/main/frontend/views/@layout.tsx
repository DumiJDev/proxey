import type React from "react"
import "@/globals.css"
import {ThemeProvider} from "@/components/theme-provider"
import {Toaster} from "@/components/ui/toaster"
import {Outlet} from "react-router";

export default function RootLayout() {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="light"
      enableSystem
      disableTransitionOnChange
      enableColorCustomization
    >
      <Outlet />
      <Toaster/>
    </ThemeProvider>
  )
}
