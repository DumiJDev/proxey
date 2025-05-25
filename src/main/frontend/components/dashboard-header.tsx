"use client"

import {SidebarTrigger} from "@/components/ui/sidebar"
import {UserNav} from "@/components/user-nav"
import {ThemeToggle} from "@/components/theme-toggle"
import {ColorSchemeSelector} from "@/components/color-scheme-selector"

export function DashboardHeader() {
  return (
    <header
      className="sticky top-0 z-50 flex h-16 items-center gap-4 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 px-4 md:px-6">
      <SidebarTrigger className="-ml-1"/>

      <div className="flex-1"/>

      <div className="flex items-center gap-2">
        <ThemeToggle/>
        <ColorSchemeSelector/>
        <UserNav/>
      </div>
    </header>
  )
}
