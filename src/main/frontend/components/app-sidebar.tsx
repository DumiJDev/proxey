"use client"


import {Link} from "react-router"
import {Activity, BarChart, Database, FileText, Server, Settings, Users} from "lucide-react"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar"
import {ThemeToggle} from "@/components/theme-toggle"
import {ColorSchemeSelector} from "@/components/color-scheme-selector"

export function AppSidebar() {
  const pathname = window.location.pathname

  const navItems = [
    {
      title: "Dashboard",
      href: "/app",
      icon: Activity,
    },
    {
      title: "Configuration Files",
      href: "/app/configs",
      icon: FileText,
    },
    {
      title: "Server Configuration",
      href: "/app/servers",
      icon: Server,
    },
    {
      title: "Backend/Upstream",
      href: "/app/upstream",
      icon: Database,
    },
    {
      title: "Logs",
      href: "/app/logs",
      icon: BarChart,
    },
    {
      title: "User Management",
      href: "/app/users",
      icon: Users,
    },
    {
      title: "Settings",
      href: "/app/settings",
      icon: Settings,
    },
  ]

  return (
    <Sidebar collapsible="icon" className="border-r">
      <SidebarHeader className="border-b">
        <div className="flex items-center gap-2 px-2 py-2">
          <div className="bg-[#009639] p-1.5 rounded-md">
            <Server className="h-4 w-4 text-white"/>
          </div>
          <span className="font-bold text-[#009639] group-data-[collapsible=icon]:hidden">Nginx Manager</span>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton asChild isActive={pathname === item.href} tooltip={item.title}>
                <Link to={item.href}>
                  <item.icon className="h-4 w-4"/>
                  <span>{item.title}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>

      <SidebarFooter className="border-t">
        <SidebarMenu>
          <SidebarMenuItem>
            <div className="flex items-center gap-2 px-2 py-1">
              <ThemeToggle/>
              <div className="group-data-[collapsible=icon]:hidden">
                <ColorSchemeSelector/>
              </div>
            </div>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>

      <SidebarRail/>
    </Sidebar>
  )
}
