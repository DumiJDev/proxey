import type React from "react"
import {SidebarProvider} from "@/components/ui/sidebar"
import {AppSidebar} from "@/components/app-sidebar"
import {DashboardHeader} from "@/components/dashboard-header"
import { Outlet } from "react-router"

export default function DashboardLayout({
                                          children,
                                        }: {
  children: React.ReactNode
}) {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <AppSidebar/>
        <div className="flex flex-1 flex-col">
          <DashboardHeader/>
          <main className="flex-1 p-4 md:p-6 transition-all duration-300"><Outlet /></main>
        </div>
      </div>
    </SidebarProvider>
  )
}
