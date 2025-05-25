"use client"

import {useState} from "react"
import {Card, CardContent} from "@/components/ui/card"
import {Button} from "@/components/ui/button"
import {Input} from "@/components/ui/input"
import {Label} from "@/components/ui/label"
import {Textarea} from "@/components/ui/textarea"
import {ChevronDown, ChevronUp, Trash2} from "lucide-react"
import {Collapsible, CollapsibleContent, CollapsibleTrigger} from "@/components/ui/collapsible"

interface LocationProps {
  id: string
  path: string
  root: string
  proxyPass: string
  tryFiles: string
  customDirectives: string
}

interface LocationBlockProps {
  location: LocationProps
  onUpdate: (data: Partial<LocationProps>) => void
  onRemove: () => void
}

export function LocationBlock({location, onUpdate, onRemove}: LocationBlockProps) {
  const [isOpen, setIsOpen] = useState(true)

  return (
    <Card className="border-l-4 border-l-[#009639]">
      <Collapsible open={isOpen} onOpenChange={setIsOpen}>
        <CollapsibleTrigger asChild>
          <Button variant="ghost" className="w-full flex items-center justify-between p-4 h-auto">
            <div className="flex items-center">
              <span className="font-mono text-sm">{location.path}</span>
              {location.proxyPass && (
                <span className="ml-2 text-xs bg-muted px-2 py-1 rounded-md">proxy: {location.proxyPass}</span>
              )}
            </div>
            {isOpen ? <ChevronUp className="h-4 w-4"/> : <ChevronDown className="h-4 w-4"/>}
          </Button>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <CardContent className="space-y-4 pt-0">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor={`location-path-${location.id}`}>Path</Label>
                <Input
                  id={`location-path-${location.id}`}
                  value={location.path}
                  onChange={(e) => onUpdate({path: e.target.value})}
                  placeholder="/"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor={`location-root-${location.id}`}>Root Directory</Label>
                <Input
                  id={`location-root-${location.id}`}
                  value={location.root}
                  onChange={(e) => onUpdate({root: e.target.value})}
                  placeholder="/var/www/html"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor={`location-proxy-${location.id}`}>Proxy Pass</Label>
              <Input
                id={`location-proxy-${location.id}`}
                value={location.proxyPass}
                onChange={(e) => onUpdate({proxyPass: e.target.value})}
                placeholder="http://backend"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor={`location-try-files-${location.id}`}>Try Files</Label>
              <Input
                id={`location-try-files-${location.id}`}
                value={location.tryFiles}
                onChange={(e) => onUpdate({tryFiles: e.target.value})}
                placeholder="$uri $uri/ =404"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor={`location-directives-${location.id}`}>Custom Directives</Label>
              <Textarea
                id={`location-directives-${location.id}`}
                value={location.customDirectives}
                onChange={(e) => onUpdate({customDirectives: e.target.value})}
                placeholder="# Add custom directives here"
                className="font-mono text-sm min-h-[100px]"
              />
            </div>
            <div className="flex justify-end">
              <Button variant="destructive" size="sm" onClick={onRemove}>
                <Trash2 className="mr-2 h-4 w-4"/>
                Remove Location
              </Button>
            </div>
          </CardContent>
        </CollapsibleContent>
      </Collapsible>
    </Card>
  )
}
