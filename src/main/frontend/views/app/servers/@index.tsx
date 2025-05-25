"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Plus, Search, Server } from "lucide-react"
import { ServerCard } from "@/components/server-card"

const servers = [
  {
    id: "1",
    name: "example.com",
    domain: "example.com",
    port: 80,
    ssl: true,
    status: "active",
    upstreams: ["app-servers"],
    lastModified: "2 days ago",
  },
  {
    id: "2",
    name: "api.example.com",
    domain: "api.example.com",
    port: 443,
    ssl: true,
    status: "active",
    upstreams: ["api-servers"],
    lastModified: "5 hours ago",
  },
  {
    id: "3",
    name: "static.example.com",
    domain: "static.example.com",
    port: 80,
    ssl: false,
    status: "inactive",
    upstreams: [],
    lastModified: "1 week ago",
  },
]

export default function ServersPage() {
  const [searchQuery, setSearchQuery] = useState("")

  const filteredServers = servers.filter(
    (server) =>
      server.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      server.domain.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Server Configuration</h1>
        <p className="text-muted-foreground">Manage your Nginx server configurations</p>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search servers..."
            className="w-full pl-8"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Button asChild>
          <Link href="/dashboard/servers/new">
            <Plus className="mr-2 h-4 w-4" />
            Add Server
          </Link>
        </Button>
      </div>

      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all">All Servers</TabsTrigger>
          <TabsTrigger value="active">Active</TabsTrigger>
          <TabsTrigger value="inactive">Inactive</TabsTrigger>
        </TabsList>
        <TabsContent value="all" className="mt-6">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredServers.map((server) => (
              <ServerCard key={server.id} server={server} />
            ))}
          </div>
          {filteredServers.length === 0 && (
            <div className="flex flex-col items-center justify-center rounded-lg border border-dashed p-8">
              <Server className="h-10 w-10 text-muted-foreground" />
              <h3 className="mt-4 text-lg font-medium">No servers found</h3>
              <p className="mt-2 text-center text-sm text-muted-foreground">
                {searchQuery ? "Try a different search term" : "Add a new server to get started"}
              </p>
              {!searchQuery && (
                <Button className="mt-4" asChild>
                  <Link href="/dashboard/servers/new">
                    <Plus className="mr-2 h-4 w-4" />
                    Add Server
                  </Link>
                </Button>
              )}
            </div>
          )}
        </TabsContent>
        <TabsContent value="active" className="mt-6">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredServers
              .filter((server) => server.status === "active")
              .map((server) => (
                <ServerCard key={server.id} server={server} />
              ))}
          </div>
        </TabsContent>
        <TabsContent value="inactive" className="mt-6">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredServers
              .filter((server) => server.status === "inactive")
              .map((server) => (
                <ServerCard key={server.id} server={server} />
              ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
