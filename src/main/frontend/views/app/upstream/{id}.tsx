"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/components/ui/use-toast"
import { ArrowLeft, Save, Plus, Trash2 } from "lucide-react"
import { UpstreamServerBlock } from "@/components/upstream-server-block"
import { UpstreamPreview } from "@/components/upstream-preview"

export default function UpstreamDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const { toast } = useToast()
  const isNewUpstream = params.id === "new"

  const [upstreamName, setUpstreamName] = useState(isNewUpstream ? "" : "app-servers")
  const [algorithm, setAlgorithm] = useState("round-robin")
  const [servers, setServers] = useState(
    isNewUpstream
      ? []
      : [
          {
            id: "1",
            host: "192.168.1.10",
            port: "8080",
            weight: "1",
            maxFails: "3",
            failTimeout: "30s",
            backup: false,
            down: false,
          },
          {
            id: "2",
            host: "192.168.1.11",
            port: "8080",
            weight: "1",
            maxFails: "3",
            failTimeout: "30s",
            backup: false,
            down: false,
          },
        ],
  )

  const handleSave = () => {
    toast({
      title: isNewUpstream ? "Upstream created" : "Upstream updated",
      description: `Upstream ${upstreamName} has been ${isNewUpstream ? "created" : "updated"} successfully`,
    })
    router.push("/dashboard/upstream")
  }

  const addServer = () => {
    const newServer = {
      id: `server_${Date.now()}`,
      host: "",
      port: "8080",
      weight: "1",
      maxFails: "3",
      failTimeout: "30s",
      backup: false,
      down: false,
    }
    setServers([...servers, newServer])
  }

  const updateServer = (id: string, data: any) => {
    setServers(
      servers.map((server) => {
        if (server.id === id) {
          return { ...server, ...data }
        }
        return server
      }),
    )
  }

  const removeServer = (id: string) => {
    setServers(servers.filter((server) => server.id !== id))
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" onClick={() => router.push("/dashboard/upstream")}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">{isNewUpstream ? "Create Upstream" : "Edit Upstream"}</h1>
            <p className="text-muted-foreground">
              {isNewUpstream ? "Configure a new upstream block" : `Editing upstream configuration for ${upstreamName}`}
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
          <Card>
            <CardHeader>
              <CardTitle>Upstream Settings</CardTitle>
              <CardDescription>Configure the basic settings for this upstream</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="upstream-name">Upstream Name</Label>
                  <Input
                    id="upstream-name"
                    value={upstreamName}
                    onChange={(e) => setUpstreamName(e.target.value)}
                    placeholder="app_servers"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="algorithm">Load Balancing Algorithm</Label>
                  <Select value={algorithm} onValueChange={setAlgorithm}>
                    <SelectTrigger id="algorithm">
                      <SelectValue placeholder="Select algorithm" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="round-robin">Round Robin</SelectItem>
                      <SelectItem value="least-conn">Least Connections</SelectItem>
                      <SelectItem value="ip-hash">IP Hash</SelectItem>
                      <SelectItem value="hash">Generic Hash</SelectItem>
                      <SelectItem value="random">Random</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <div>
                <CardTitle>Servers</CardTitle>
                <CardDescription>Configure the servers in this upstream group</CardDescription>
              </div>
              <Button onClick={addServer}>
                <Plus className="mr-2 h-4 w-4" />
                Add Server
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              {servers.map((server) => (
                <UpstreamServerBlock
                  key={server.id}
                  server={server}
                  onUpdate={(data) => updateServer(server.id, data)}
                  onRemove={() => removeServer(server.id)}
                />
              ))}
              {servers.length === 0 && (
                <div className="flex flex-col items-center justify-center rounded-lg border border-dashed p-8">
                  <p className="text-center text-sm text-muted-foreground">
                    No servers defined. Add a server to configure this upstream.
                  </p>
                  <Button className="mt-4" onClick={addServer}>
                    <Plus className="mr-2 h-4 w-4" />
                    Add Server
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Configuration Preview</CardTitle>
              <CardDescription>Preview of the generated Nginx configuration</CardDescription>
            </CardHeader>
            <CardContent>
              <UpstreamPreview upstreamName={upstreamName} algorithm={algorithm} servers={servers} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Status</CardTitle>
              <CardDescription>Current status of this upstream group</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Status</span>
                <Badge variant={servers.length > 0 ? "default" : "secondary"}>
                  {servers.length > 0 ? "Configured" : "Not Configured"}
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Servers</span>
                <span>{servers.length}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Algorithm</span>
                <span className="capitalize">{algorithm.replace("-", " ")}</span>
              </div>
              {!isNewUpstream && (
                <Button variant="destructive" className="w-full justify-start">
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete Upstream
                </Button>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
