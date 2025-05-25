"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/components/ui/use-toast"
import { ArrowLeft, Save, Plus, Trash2, FileCode, Shield } from "lucide-react"
import { LocationBlock } from "@/components/location-block"
import { ServerPreview } from "@/components/server-preview"

export default function ServerDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const { toast } = useToast()
  const [activeTab, setActiveTab] = useState("general")
  const [serverName, setServerName] = useState("example.com")
  const [port, setPort] = useState("80")
  const [sslEnabled, setSslEnabled] = useState(false)
  const [rootDirectory, setRootDirectory] = useState("/var/www/html")
  const [locations, setLocations] = useState([
    {
      id: "1",
      path: "/",
      root: "/var/www/html",
      proxyPass: "",
      tryFiles: "$uri $uri/ =404",
      customDirectives: "",
    },
    {
      id: "2",
      path: "/api",
      root: "",
      proxyPass: "http://api_backend",
      tryFiles: "",
      customDirectives: "proxy_set_header Host $host;\nproxy_set_header X-Real-IP $remote_addr;",
    },
  ])

  const isNewServer = params.id === "new"

  const handleSave = () => {
    toast({
      title: isNewServer ? "Server created" : "Server updated",
      description: `Server ${serverName} has been ${isNewServer ? "created" : "updated"} successfully`,
    })
    router.push("/dashboard/servers")
  }

  const addLocation = () => {
    const newLocation = {
      id: `loc_${Date.now()}`,
      path: "/new-location",
      root: "",
      proxyPass: "",
      tryFiles: "",
      customDirectives: "",
    }
    setLocations([...locations, newLocation])
  }

  const updateLocation = (id: string, data: any) => {
    setLocations(
      locations.map((loc) => {
        if (loc.id === id) {
          return { ...loc, ...data }
        }
        return loc
      }),
    )
  }

  const removeLocation = (id: string) => {
    setLocations(locations.filter((loc) => loc.id !== id))
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" onClick={() => router.push("/dashboard/servers")}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">{isNewServer ? "Create Server" : "Edit Server"}</h1>
            <p className="text-muted-foreground">
              {isNewServer ? "Configure a new server block" : `Editing server configuration for ${serverName}`}
            </p>
          </div>
        </div>
        <Button onClick={handleSave}>
          <Save className="mr-2 h-4 w-4" />
          Save Configuration
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-2 space-y-6">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="general">General</TabsTrigger>
              <TabsTrigger value="locations">Locations</TabsTrigger>
              <TabsTrigger value="ssl">SSL</TabsTrigger>
              <TabsTrigger value="advanced">Advanced</TabsTrigger>
            </TabsList>

            <TabsContent value="general" className="space-y-4 pt-4">
              <Card>
                <CardHeader>
                  <CardTitle>Server Settings</CardTitle>
                  <CardDescription>Configure the basic settings for this server</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="server-name">Server Name</Label>
                      <Input
                        id="server-name"
                        value={serverName}
                        onChange={(e) => setServerName(e.target.value)}
                        placeholder="example.com"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="port">Port</Label>
                      <Input id="port" value={port} onChange={(e) => setPort(e.target.value)} placeholder="80" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="root-directory">Root Directory</Label>
                    <Input
                      id="root-directory"
                      value={rootDirectory}
                      onChange={(e) => setRootDirectory(e.target.value)}
                      placeholder="/var/www/html"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="ssl-enabled">SSL Enabled</Label>
                      <p className="text-sm text-muted-foreground">Enable HTTPS for this server</p>
                    </div>
                    <Switch id="ssl-enabled" checked={sslEnabled} onCheckedChange={setSslEnabled} />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="locations" className="space-y-4 pt-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <div>
                    <CardTitle>Location Blocks</CardTitle>
                    <CardDescription>Configure URL paths and how they are handled</CardDescription>
                  </div>
                  <Button onClick={addLocation}>
                    <Plus className="mr-2 h-4 w-4" />
                    Add Location
                  </Button>
                </CardHeader>
                <CardContent className="space-y-4">
                  {locations.map((location) => (
                    <LocationBlock
                      key={location.id}
                      location={location}
                      onUpdate={(data) => updateLocation(location.id, data)}
                      onRemove={() => removeLocation(location.id)}
                    />
                  ))}
                  {locations.length === 0 && (
                    <div className="flex flex-col items-center justify-center rounded-lg border border-dashed p-8">
                      <p className="text-center text-sm text-muted-foreground">
                        No location blocks defined. Add a location block to configure URL paths.
                      </p>
                      <Button className="mt-4" onClick={addLocation}>
                        <Plus className="mr-2 h-4 w-4" />
                        Add Location
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="ssl" className="space-y-4 pt-4">
              <Card>
                <CardHeader>
                  <CardTitle>SSL Configuration</CardTitle>
                  <CardDescription>Configure SSL certificates and settings</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="ssl-enabled-tab">SSL Enabled</Label>
                      <p className="text-sm text-muted-foreground">Enable HTTPS for this server</p>
                    </div>
                    <Switch
                      id="ssl-enabled-tab"
                      checked={sslEnabled}
                      onCheckedChange={(checked) => {
                        setSslEnabled(checked)
                        if (checked && port === "80") {
                          setPort("443")
                        } else if (!checked && port === "443") {
                          setPort("80")
                        }
                      }}
                    />
                  </div>

                  {sslEnabled && (
                    <>
                      <div className="space-y-2">
                        <Label htmlFor="ssl-certificate">SSL Certificate Path</Label>
                        <Input
                          id="ssl-certificate"
                          placeholder="/etc/nginx/ssl/example.com.crt"
                          defaultValue="/etc/nginx/ssl/example.com.crt"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="ssl-certificate-key">SSL Certificate Key Path</Label>
                        <Input
                          id="ssl-certificate-key"
                          placeholder="/etc/nginx/ssl/example.com.key"
                          defaultValue="/etc/nginx/ssl/example.com.key"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="ssl-protocols">SSL Protocols</Label>
                        <Input id="ssl-protocols" placeholder="TLSv1.2 TLSv1.3" defaultValue="TLSv1.2 TLSv1.3" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="ssl-ciphers">SSL Ciphers</Label>
                        <Input id="ssl-ciphers" placeholder="HIGH:!aNULL:!MD5" defaultValue="HIGH:!aNULL:!MD5" />
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                          <Label htmlFor="ssl-redirect">HTTP to HTTPS Redirect</Label>
                          <p className="text-sm text-muted-foreground">Automatically redirect HTTP requests to HTTPS</p>
                        </div>
                        <Switch id="ssl-redirect" defaultChecked />
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="advanced" className="space-y-4 pt-4">
              <Card>
                <CardHeader>
                  <CardTitle>Advanced Settings</CardTitle>
                  <CardDescription>Configure advanced server settings</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="client-max-body-size">Client Max Body Size</Label>
                    <Input id="client-max-body-size" placeholder="1m" defaultValue="1m" />
                    <p className="text-xs text-muted-foreground">Maximum allowed size of the client request body</p>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="keepalive-timeout">Keepalive Timeout</Label>
                    <Input id="keepalive-timeout" placeholder="65" defaultValue="65" />
                    <p className="text-xs text-muted-foreground">
                      Timeout during which a keep-alive client connection will stay open
                    </p>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="custom-directives">Custom Directives</Label>
                    <Textarea
                      id="custom-directives"
                      placeholder="# Add custom directives here"
                      className="font-mono text-sm h-32"
                    />
                    <p className="text-xs text-muted-foreground">
                      Add any custom Nginx directives for this server block
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Configuration Preview</CardTitle>
              <CardDescription>Preview of the generated Nginx configuration</CardDescription>
            </CardHeader>
            <CardContent>
              <ServerPreview
                serverName={serverName}
                port={port}
                sslEnabled={sslEnabled}
                rootDirectory={rootDirectory}
                locations={locations}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full justify-start">
                <FileCode className="mr-2 h-4 w-4" />
                Test Configuration
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Shield className="mr-2 h-4 w-4" />
                Apply Configuration
              </Button>
              {!isNewServer && (
                <Button variant="destructive" className="w-full justify-start">
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete Server
                </Button>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
