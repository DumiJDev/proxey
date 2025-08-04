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
import {ExternalLink, FileText, Globe, MoreHorizontal, Shield} from "lucide-react"

interface ServerProps {
  id: string
  name: string
  domain: string
  port: number
  ssl: boolean
  status: string
  upstreams: string[]
  lastModified: string
}

interface ServerCardProps {
  server: ServerProps
}

export function ServerCard({server}: ServerCardProps) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-base">{server.name}</CardTitle>
            <CardDescription className="flex items-center mt-1">
              <Globe className="mr-1 h-3 w-3"/>
              {server.domain}:{server.port}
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
                <Link to={`/dashboard/servers/${server.id}`}>
                  <FileText className="mr-2 h-4 w-4"/>
                  Edit Configuration
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <ExternalLink className="mr-2 h-4 w-4"/>
                Visit Site
              </DropdownMenuItem>
              <DropdownMenuSeparator/>
              <DropdownMenuItem className="text-red-600">Delete Server</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Status</span>
            <Badge variant={server.status === "active" ? "default" : "secondary"}>
              {server.status === "active" ? "Active" : "Inactive"}
            </Badge>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">SSL</span>
            <div className="flex items-center">
              {server.ssl ? (
                <Shield className="mr-1 h-4 w-4 text-green-500"/>
              ) : (
                <Shield className="mr-1 h-4 w-4 text-muted-foreground"/>
              )}
              <span>{server.ssl ? "Enabled" : "Disabled"}</span>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Upstreams</span>
            <span>{server.upstreams.length || "None"}</span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="border-t pt-4">
        <div className="flex w-full items-center justify-between">
          <span className="text-xs text-muted-foreground">Modified {server.lastModified}</span>
          <Button size="sm" asChild>
            <Link to={`/dashboard/servers/${server.id}`}>Configure</Link>
          </Button>
        </div>
      </CardFooter>
    </Card>
  )
}
