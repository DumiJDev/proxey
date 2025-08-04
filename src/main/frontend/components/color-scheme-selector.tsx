"use client"

import * as React from "react"
import {Check, Download, Palette, Plus, Upload} from "lucide-react"
import {Button} from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {ColorSchemeCustomizer} from "@/components/color-scheme-customizer"
import {useColorScheme} from "@/hooks/use-color-scheme"

export function ColorSchemeSelector() {
  const {currentScheme, schemes, setScheme, exportScheme, importScheme} = useColorScheme()
  const [isCustomizerOpen, setIsCustomizerOpen] = React.useState(false)

  const handleImport = () => {
    const input = document.createElement("input")
    input.type = "file"
    input.accept = ".json"
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0]
      if (file) {
        const reader = new FileReader()
        reader.onload = (e) => {
          try {
            const scheme = JSON.parse(e.target?.result as string)
            importScheme(scheme)
          } catch (error) {
            console.error("Failed to import color scheme:", error)
          }
        }
        reader.readAsText(file)
      }
    }
    input.click()
  }

  return (
    <Dialog open={isCustomizerOpen} onOpenChange={setIsCustomizerOpen}>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" className="h-9 w-9">
            <Palette className="h-4 w-4"/>
            <span className="sr-only">Color scheme</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56">
          <DropdownMenuLabel>Color Schemes</DropdownMenuLabel>
          <DropdownMenuSeparator/>

          {schemes.map((scheme) => (
            <DropdownMenuItem
              key={scheme.id}
              onClick={() => setScheme(scheme.id)}
              className="flex items-center justify-between"
            >
              <div className="flex items-center">
                <div className="w-4 h-4 rounded-full mr-2 border" style={{backgroundColor: scheme.colors.primary}}/>
                <span>{scheme.name}</span>
              </div>
              {currentScheme?.id === scheme.id && <Check className="h-4 w-4"/>}
            </DropdownMenuItem>
          ))}

          <DropdownMenuSeparator/>

          <DialogTrigger asChild>
            <DropdownMenuItem>
              <Plus className="mr-2 h-4 w-4"/>
              Create Custom
            </DropdownMenuItem>
          </DialogTrigger>

          <DropdownMenuItem onClick={() => exportScheme(currentScheme!)}>
            <Download className="mr-2 h-4 w-4"/>
            Export Current
          </DropdownMenuItem>

          <DropdownMenuItem onClick={handleImport}>
            <Upload className="mr-2 h-4 w-4"/>
            Import Scheme
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Customize Color Scheme</DialogTitle>
          <DialogDescription>Create your own color scheme by adjusting the colors below.</DialogDescription>
        </DialogHeader>
        <ColorSchemeCustomizer onClose={() => setIsCustomizerOpen(false)}/>
      </DialogContent>
    </Dialog>
  )
}
