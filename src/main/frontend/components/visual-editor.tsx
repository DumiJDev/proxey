"use client"

import {useEffect, useState} from "react"
import {Card, CardContent} from "@/components/ui/card"
import {Button} from "@/components/ui/button"
import {Input} from "@/components/ui/input"
import {Label} from "@/components/ui/label"
import {Tabs, TabsContent, TabsList, TabsTrigger} from "@/components/ui/tabs"
import {Accordion, AccordionContent, AccordionItem, AccordionTrigger} from "@/components/ui/accordion"
import {Database, Plus, Server, Trash2} from "lucide-react"
import {ThemeToggle} from "@/components/theme-toggle"
import {ColorSchemeSelector} from "@/components/color-scheme-selector"

interface VisualEditorProps {
  value: string
  onChange: (value: string) => void
}

export function VisualEditor({value, onChange}: VisualEditorProps) {
  const [mounted, setMounted] = useState(false)
  const [activeTab, setActiveTab] = useState("general")

  // This is a simplified visual editor for the demo
  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="h-full w-full bg-muted p-4">
        <div className="h-full w-full animate-pulse rounded-md bg-muted-foreground/10"></div>
      </div>
    )
  }

  return (
    <div className="h-full overflow-auto theme-transition">
      <div
        className="sticky top-0 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b z-10 p-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Visual Configuration Editor</h3>
          <div className="flex items-center gap-2">
            <ThemeToggle/>
            <ColorSchemeSelector/>
          </div>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full">
        <div
          className="border-b sticky top-[73px] bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 z-10">
          <TabsList className="w-full justify-start rounded-none border-b bg-transparent p-0">
            <TabsTrigger
              value="general"
              className="rounded-none border-b-2 border-transparent px-4 py-2 data-[state=active]:border-primary theme-transition"
            >
              General
            </TabsTrigger>
            <TabsTrigger
              value="http"
              className="rounded-none border-b-2 border-transparent px-4 py-2 data-[state=active]:border-primary theme-transition"
            >
              HTTP
            </TabsTrigger>
            <TabsTrigger
              value="servers"
              className="rounded-none border-b-2 border-transparent px-4 py-2 data-[state=active]:border-primary theme-transition"
            >
              Servers
            </TabsTrigger>
            <TabsTrigger
              value="upstreams"
              className="rounded-none border-b-2 border-transparent px-4 py-2 data-[state=active]:border-primary theme-transition"
            >
              Upstreams
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="general" className="p-4 space-y-6">
          <Card className="theme-transition">
            <CardContent className="pt-6 space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="user">User</Label>
                  <Input id="user" defaultValue="nginx" className="theme-transition"/>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="worker-processes">Worker Processes</Label>
                  <Input id="worker-processes" defaultValue="auto" className="theme-transition"/>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="error-log">Error Log</Label>
                <Input id="error-log" defaultValue="/var/log/nginx/error.log notice" className="theme-transition"/>
              </div>
              <div className="space-y-2">
                <Label htmlFor="pid">PID</Label>
                <Input id="pid" defaultValue="/var/run/nginx.pid" className="theme-transition"/>
              </div>
            </CardContent>
          </Card>

          <Card className="theme-transition">
            <CardContent className="pt-6 space-y-4">
              <h3 className="text-lg font-medium">Events</h3>
              <div className="space-y-2">
                <Label htmlFor="worker-connections">Worker Connections</Label>
                <Input id="worker-connections" defaultValue="1024" className="theme-transition"/>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="http" className="p-4 space-y-6">
          <Card className="theme-transition">
            <CardContent className="pt-6 space-y-4">
              <h3 className="text-lg font-medium">HTTP Settings</h3>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="default-type">Default Type</Label>
                  <Input id="default-type" defaultValue="application/octet-stream" className="theme-transition"/>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="keepalive-timeout">Keepalive Timeout</Label>
                  <Input id="keepalive-timeout" defaultValue="65" className="theme-transition"/>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="log-format">Log Format</Label>
                <Input id="log-format" defaultValue="main" className="theme-transition"/>
              </div>
              <div className="space-y-2">
                <Label htmlFor="access-log">Access Log</Label>
                <Input id="access-log" defaultValue="/var/log/nginx/access.log main" className="theme-transition"/>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="servers" className="p-4 space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-medium">Server Blocks</h3>
            <Button className="theme-transition">
              <Plus className="mr-2 h-4 w-4"/>
              Add Server
            </Button>
          </div>

          <Accordion type="multiple" className="w-full">
            <AccordionItem value="server-1" className="theme-transition">
              <AccordionTrigger className="hover:no-underline theme-transition">
                <div className="flex items-center">
                  <Server className="mr-2 h-4 w-4"/>
                  <span>example.com</span>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <div className="space-y-4 p-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="server-name">Server Name</Label>
                      <Input id="server-name" defaultValue="example.com" className="theme-transition"/>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="server-port">Port</Label>
                      <Input id="server-port" defaultValue="80" className="theme-transition"/>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="server-root">Root Directory</Label>
                    <Input id="server-root" defaultValue="/var/www/html" className="theme-transition"/>
                  </div>
                  <div className="flex justify-end">
                    <Button variant="destructive" size="sm" className="theme-transition">
                      <Trash2 className="mr-2 h-4 w-4"/>
                      Remove Server
                    </Button>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="server-2" className="theme-transition">
              <AccordionTrigger className="hover:no-underline theme-transition">
                <div className="flex items-center">
                  <Server className="mr-2 h-4 w-4"/>
                  <span>api.example.com</span>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <div className="space-y-4 p-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="server-name-2">Server Name</Label>
                      <Input id="server-name-2" defaultValue="api.example.com" className="theme-transition"/>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="server-port-2">Port</Label>
                      <Input id="server-port-2" defaultValue="443" className="theme-transition"/>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="server-root-2">Root Directory</Label>
                    <Input id="server-root-2" defaultValue="/var/www/api" className="theme-transition"/>
                  </div>
                  <div className="flex justify-end">
                    <Button variant="destructive" size="sm" className="theme-transition">
                      <Trash2 className="mr-2 h-4 w-4"/>
                      Remove Server
                    </Button>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </TabsContent>

        <TabsContent value="upstreams" className="p-4 space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-medium">Upstream Blocks</h3>
            <Button className="theme-transition">
              <Plus className="mr-2 h-4 w-4"/>
              Add Upstream
            </Button>
          </div>

          <Accordion type="multiple" className="w-full">
            <AccordionItem value="upstream-1" className="theme-transition">
              <AccordionTrigger className="hover:no-underline theme-transition">
                <div className="flex items-center">
                  <Database className="mr-2 h-4 w-4"/>
                  <span>app_servers</span>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <div className="space-y-4 p-4">
                  <div className="space-y-2">
                    <Label htmlFor="upstream-name">Upstream Name</Label>
                    <Input id="upstream-name" defaultValue="app_servers" className="theme-transition"/>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center mb-2">
                      <Label>Servers</Label>
                      <Button size="sm" variant="outline" className="theme-transition">
                        <Plus className="mr-2 h-3 w-3"/>
                        Add Server
                      </Button>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Input defaultValue="192.168.1.10:8080" className="flex-1 theme-transition"/>
                        <Button variant="ghost" size="icon" className="theme-transition">
                          <Trash2 className="h-4 w-4"/>
                        </Button>
                      </div>
                      <div className="flex items-center gap-2">
                        <Input defaultValue="192.168.1.11:8080" className="flex-1 theme-transition"/>
                        <Button variant="ghost" size="icon" className="theme-transition">
                          <Trash2 className="h-4 w-4"/>
                        </Button>
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-end">
                    <Button variant="destructive" size="sm" className="theme-transition">
                      <Trash2 className="mr-2 h-4 w-4"/>
                      Remove Upstream
                    </Button>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </TabsContent>
      </Tabs>
    </div>
  )
}
