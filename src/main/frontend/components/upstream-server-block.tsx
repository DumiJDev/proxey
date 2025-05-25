"use client"

import {useState} from "react"
import {Card, CardContent} from "@/components/ui/card"
import {Button} from "@/components/ui/button"
import {Input} from "@/components/ui/input"
import {Label} from "@/components/ui/label"
import {Switch} from "@/components/ui/switch"
import {ChevronDown, ChevronUp, Trash2} from "lucide-react"
import {Collapsible, CollapsibleContent, CollapsibleTrigger} from "@/components/ui/collapsible"

interface ServerProps {
  id: string
  host: string
  port: string
  weight: string
  maxFails: string
  failTimeout: string
  backup: boolean
  down: boolean
}

interface UpstreamServerBlockProps {
  server: ServerProps
  onUpdate: (data: Partial<ServerProps>) => void
  onRemove: () => void
}

export function UpstreamServerBlock({server, onUpdate, onRemove}: UpstreamServerBlockProps) {
  const [isOpen, setIsOpen] = useState(true)

  return (
    <Card className="border-l-4 border-l-[#009639]">
      <Collapsible open={isOpen} onOpenChange={setIsOpen}>
        <CollapsibleTrigger asChild>
          <Button variant="ghost" className="w-full flex items-center justify-between p-4 h-auto">
            <div className="flex items-center">
              <span className="font-mono text-sm">{server.host ? `${server.host}:${server.port}` : "New Server"}</span>
              {server.backup && <span className="ml-2 text-xs bg-muted px-2 py-1 rounded-md">backup</span>}
              {server.down && (
                <span
                  className="ml-2 text-xs bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300 px-2 py-1 rounded-md">
                  down
                </span>
              )}
            </div>
            {isOpen ? <ChevronUp className="h-4 w-4"/> : <ChevronDown className="h-4 w-4"/>}
          </Button>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <CardContent className="space-y-4 pt-0">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor={`server-host-${server.id}`}>Host</Label>
                <Input
                  id={`server-host-${server.id}`}
                  value={server.host}
                  onChange={(e) => onUpdate({host: e.target.value})}
                  placeholder="192.168.1.10"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor={`server-port-${server.id}`}>Port</Label>
                <Input
                  id={`server-port-${server.id}`}
                  value={server.port}
                  onChange={(e) => onUpdate({port: e.target.value})}
                  placeholder="8080"
                />
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor={`server-weight-${server.id}`}>Weight</Label>
                <Input
                  id={`server-weight-${server.id}`}
                  value={server.weight}
                  onChange={(e) => onUpdate({weight: e.target.value})}
                  placeholder="1"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor={`server-max-fails-${server.id}`}>Max Fails</Label>
                <Input
                  id={`server-max-fails-${server.id}`}
                  value={server.maxFails}
                  onChange={(e) => onUpdate({maxFails: e.target.value})}
                  placeholder="3"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor={`server-fail-timeout-${server.id}`}>Fail Timeout</Label>
                <Input
                  id={`server-fail-timeout-${server.id}`}
                  value={server.failTimeout}
                  onChange={(e) => onUpdate({failTimeout: e.target.value})}
                  placeholder="30s"
                />
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor={`server-backup-${server.id}`}>Backup</Label>
                  <p className="text-xs text-muted-foreground">Mark as a backup server</p>
                </div>
                <Switch
                  id={`server-backup-${server.id}`}
                  checked={server.backup}
                  onCheckedChange={(checked) => onUpdate({backup: checked})}
                />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor={`server-down-${server.id}`}>Down</Label>
                  <p className="text-xs text-muted-foreground">Mark as unavailable</p>
                </div>
                <Switch
                  id={`server-down-${server.id}`}
                  checked={server.down}
                  onCheckedChange={(checked) => onUpdate({down: checked})}
                />
              </div>
            </div>
            <div className="flex justify-end">
              <Button variant="destructive" size="sm" onClick={onRemove}>
                <Trash2 className="mr-2 h-4 w-4"/>
                Remove Server
              </Button>
            </div>
          </CardContent>
        </CollapsibleContent>
      </Collapsible>
    </Card>
  )
}
