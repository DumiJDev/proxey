"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Plus, Save, Check, RefreshCw } from "lucide-react"
import { useToast } from "@/components/ui/use-toast"
import { ConfigEditor } from "@/components/config-editor"
import { VisualEditor } from "@/components/visual-editor"

const SAMPLE_CONFIG = `# Sample nginx.conf
user nginx;
worker_processes auto;
error_log /var/log/nginx/error.log notice;
pid /var/run/nginx.pid;

events {
    worker_connections 1024;
}

http {
    include /etc/nginx/mime.types;
    default_type application/octet-stream;
    
    log_format main '$remote_addr - $remote_user [$time_local] "$request" '
                    '$status $body_bytes_sent "$http_referer" '
                    '"$http_user_agent" "$http_x_forwarded_for"';
    
    access_log /var/log/nginx/access.log main;
    sendfile on;
    keepalive_timeout 65;
    
    include /etc/nginx/conf.d/*.conf;
}`

export default function ConfigsPage() {
  const [configContent, setConfigContent] = useState(SAMPLE_CONFIG)
  const [isSaving, setIsSaving] = useState(false)
  const { toast } = useToast()

  const handleSave = () => {
    setIsSaving(true)
    // In a real app, this would be a server action to save the config
    setTimeout(() => {
      setIsSaving(false)
      toast({
        title: "Configuration saved",
        description: "Your changes have been saved successfully",
      })
    }, 1000)
  }

  const handleValidate = () => {
    // In a real app, this would be a server action to validate the config
    toast({
      title: "Configuration is valid",
      description: "Syntax check passed successfully",
    })
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Configuration Files</h1>
        <p className="text-muted-foreground">View and edit Nginx configuration files</p>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          New Configuration
        </Button>
        <Button variant="outline">
          <RefreshCw className="mr-2 h-4 w-4" />
          Reload Configurations
        </Button>
      </div>

      <Card className="overflow-hidden">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>nginx.conf</CardTitle>
              <CardDescription>Main Nginx configuration file</CardDescription>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={handleValidate}>
                <Check className="mr-2 h-4 w-4" />
                Validate
              </Button>
              <Button size="sm" onClick={handleSave} disabled={isSaving}>
                <Save className="mr-2 h-4 w-4" />
                {isSaving ? "Saving..." : "Save"}
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Tabs defaultValue="editor">
            <div className="border-b">
              <TabsList className="w-full justify-start rounded-none border-b bg-transparent p-0">
                <TabsTrigger
                  value="editor"
                  className="rounded-none border-b-2 border-transparent px-4 py-2 data-[state=active]:border-[#009639]"
                >
                  Editor
                </TabsTrigger>
                <TabsTrigger
                  value="visual"
                  className="rounded-none border-b-2 border-transparent px-4 py-2 data-[state=active]:border-[#009639]"
                >
                  Visual Editor
                </TabsTrigger>
              </TabsList>
            </div>
            <TabsContent value="editor" className="m-0">
              <div className="h-[600px] border-0 p-0">
                <ConfigEditor value={configContent} onChange={setConfigContent} />
              </div>
            </TabsContent>
            <TabsContent value="visual" className="m-0">
              <div className="h-[600px] border-0 p-0">
                <VisualEditor value={configContent} onChange={setConfigContent} />
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
        <CardFooter className="border-t bg-muted/50 px-6 py-3">
          <div className="flex w-full items-center justify-between text-xs text-muted-foreground">
            <span>Last modified: Today, 14:32</span>
            <span>Modified by: Admin User</span>
          </div>
        </CardFooter>
      </Card>
    </div>
  )
}
