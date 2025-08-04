"use client"

import * as React from "react"
import {Button} from "@/components/ui/button"
import {Input} from "@/components/ui/input"
import {Popover, PopoverContent, PopoverTrigger} from "@/components/ui/popover"

interface ColorPickerProps {
  color: string
  onChange: (color: string) => void
}

export function ColorPicker({color, onChange}: ColorPickerProps) {
  const [isOpen, setIsOpen] = React.useState(false)
  const [inputValue, setInputValue] = React.useState(color)

  React.useEffect(() => {
    setInputValue(color)
  }, [color])

  const handleInputChange = (value: string) => {
    setInputValue(value)
    if (/^#[0-9A-F]{6}$/i.test(value)) {
      onChange(value)
    }
  }

  const presetColors = [
    "#009639",
    "#0ea5e9",
    "#8b5cf6",
    "#ec4899",
    "#f97316",
    "#ef4444",
    "#22c55e",
    "#eab308",
    "#6366f1",
    "#f59e0b",
    "#10b981",
    "#3b82f6",
    "#8b5cf6",
    "#f43f5e",
    "#06b6d4",
    "#84cc16",
    "#f59e0b",
    "#ef4444",
    "#8b5cf6",
    "#06b6d4",
  ]

  return (
    <div className="flex items-center gap-2">
      <Popover open={isOpen} onOpenChange={setIsOpen}>
        <PopoverTrigger asChild>
          <Button variant="outline" className="w-12 h-8 p-0 border-2" style={{backgroundColor: color}}>
            <span className="sr-only">Pick color</span>
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-64">
          <div className="space-y-3">
            <div>
              <input
                type="color"
                value={color}
                onChange={(e) => onChange(e.target.value)}
                className="w-full h-8 rounded border cursor-pointer"
              />
            </div>
            <div className="grid grid-cols-5 gap-2">
              {presetColors.map((presetColor) => (
                <button
                  key={presetColor}
                  className="w-8 h-8 rounded border-2 border-gray-200 hover:border-gray-400 transition-colors"
                  style={{backgroundColor: presetColor}}
                  onClick={() => {
                    onChange(presetColor)
                    setIsOpen(false)
                  }}
                />
              ))}
            </div>
          </div>
        </PopoverContent>
      </Popover>
      <Input
        value={inputValue}
        onChange={(e) => handleInputChange(e.target.value)}
        placeholder="#000000"
        className="font-mono text-sm"
      />
    </div>
  )
}
