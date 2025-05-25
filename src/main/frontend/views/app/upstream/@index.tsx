"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Plus, Search, Database } from "lucide-react"
import { UpstreamCard } from "@/components/upstream-card"

const upstreams = [
  {
    id: "1",
    name: "app-servers",
    algorithm: "round-robin",
    servers: [
      { host: "192.168.1.10", port: 8080, weight: 1, status: "healthy" },
      { host: "192.168.1.11", port: 8080, weight: 1, status: "healthy" },
    ],
    status: "healthy",
    lastModified: "2 days ago",
  },
  {
    id: "2",
    name: "api-servers",
    algorithm: "least-conn",
    servers: [
      { host: "192.168.1.20", port: 8081, weight: 1, status: "healthy" },
      { host: "192.168.1.21", port: 8081, weight: 1, status: "unhealthy" },
      { host: "192.168.1.22", port: 8081, weight: 2, status: "healthy" },
    ],
    status: "degraded",
    lastModified: "5 hours ago",
  },
  {
    id: "3",
    name: "static-servers",
    algorithm: "ip-hash",
    servers: [{ host: "192.168.1.30", port: 8082, weight: 1, status: "healthy" }],
    status: "healthy",
    lastModified: "1 week ago",
  },
]

export default function UpstreamPage() {
  const [searchQuery, setSearchQuery] = useState("")

  const filteredUpstreams = upstreams.filter((upstream) =>
    upstream.name.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Backend/Upstream</h1>
        <p className="text-muted-foreground">Manage your Nginx upstream server groups</p>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search upstreams..."
            className="w-full pl-8"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Button asChild>
          <Link href="/dashboard/upstream/new">
            <Plus className="mr-2 h-4 w-4" />
            Add Upstream
          </Link>
        </Button>
      </div>

      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all">All Upstreams</TabsTrigger>
          <TabsTrigger value="healthy">Healthy</TabsTrigger>
          <TabsTrigger value="degraded">Degraded</TabsTrigger>
        </TabsList>
        <TabsContent value="all" className="mt-6">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredUpstreams.map((upstream) => (
              <UpstreamCard key={upstream.id} upstream={upstream} />
            ))}
          </div>
          {filteredUpstreams.length === 0 && (
            <div className="flex flex-col items-center justify-center rounded-lg border border-dashed p-8">
              <Database className="h-10 w-10 text-muted-foreground" />
              <h3 className="mt-4 text-lg font-medium">No upstreams found</h3>
              <p className="mt-2 text-center text-sm text-muted-foreground">
                {searchQuery ? "Try a different search term" : "Add a new upstream to get started"}
              </p>
              {!searchQuery && (
                <Button className="mt-4" asChild>
                  <Link href="/dashboard/upstream/new">
                    <Plus className="mr-2 h-4 w-4" />
                    Add Upstream
                  </Link>
                </Button>
              )}
            </div>
          )}
        </TabsContent>
        <TabsContent value="healthy" className="mt-6">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredUpstreams
              .filter((upstream) => upstream.status === "healthy")
              .map((upstream) => (
                <UpstreamCard key={upstream.id} upstream={upstream} />
              ))}
          </div>
        </TabsContent>
        <TabsContent value="degraded" className="mt-6">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredUpstreams
              .filter((upstream) => upstream.status === "degraded")
              .map((upstream) => (
                <UpstreamCard key={upstream.id} upstream={upstream} />
              ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
