import {Link} from "react-router"
import {Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle} from "@/components/ui/card"
import {Badge} from "@/components/ui/badge"
import {Button} from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {CheckCircle, Database, MoreHorizontal, XCircle} from "lucide-react"

interface UpstreamServerProps {
  host: string
  port: number
  weight: number
  status: string
}

interface UpstreamProps {
  id: string
  name: string
  algorithm: string
  servers: UpstreamServerProps[]
  status: string
  lastModified: string
}

interface UpstreamCardProps {
  upstream: UpstreamProps
}

export function UpstreamCard({upstream}: UpstreamCardProps) {
  const healthyServers = upstream.servers.filter((server) => server.status === "healthy").length
  const totalServers = upstream.servers.length

  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-base">{upstream.name}</CardTitle>
            <CardDescription className="flex items-center mt-1">
              <Database className="mr-1 h-3 w-3"/>
              {upstream.algorithm}
            </CardDescription>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <MoreHorizontal className="h-4 w-4"/>
                <span className="sr-only">Open menu</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuItem asChild>
                <Link to={`/dashboard/upstream/${upstream.id}`}>Edit Upstream</Link>
              </DropdownMenuItem>
              <DropdownMenuItem>Add Server</DropdownMenuItem>
              <DropdownMenuSeparator/>
              <DropdownMenuItem className="text-red-600">Delete Upstream</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Status</span>
            <Badge
              variant={upstream.status === "healthy" ? "default" : "outline"}
              className={upstream.status === "degraded" ? "border-yellow-500 text-yellow-500" : ""}
            >
              {upstream.status === "healthy" ? "Healthy" : "Degraded"}
            </Badge>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Servers</span>
            <div className="flex items-center">
              <span className="mr-1">
                {healthyServers}/{totalServers}
              </span>
              {upstream.status === "healthy" ? (
                <CheckCircle className="h-4 w-4 text-green-500"/>
              ) : (
                <XCircle className="h-4 w-4 text-yellow-500"/>
              )}
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Algorithm</span>
            <span>{upstream.algorithm}</span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="border-t pt-4">
        <div className="flex w-full items-center justify-between">
          <span className="text-xs text-muted-foreground">Modified {upstream.lastModified}</span>
          <Button size="sm" asChild>
            <Link to={`/dashboard/upstream/${upstream.id}`}>Configure</Link>
          </Button>
        </div>
      </CardFooter>
    </Card>
  )
}
