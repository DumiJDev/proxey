"use client"

import {useState} from "react"
import {Label} from "@/components/ui/label"
import {Slider} from "@/components/ui/slider"
import {Switch} from "@/components/ui/switch"

export function ThemeCustomizer() {
  const [borderRadius, setBorderRadius] = useState(8)
  const [animationSpeed, setAnimationSpeed] = useState(300)
  const [enableAnimations, setEnableAnimations] = useState(true)

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label>Border Radius</Label>
          <span className="w-12 text-right">{borderRadius}px</span>
        </div>
        <Slider value={[borderRadius]} min={0} max={20} step={1} onValueChange={(value) => setBorderRadius(value[0])}/>
      </div>

      <div className="flex items-center justify-between">
        <div className="space-y-0.5">
          <Label>Enable Animations</Label>
          <p className="text-sm text-muted-foreground">Toggle UI animations on or off</p>
        </div>
        <Switch checked={enableAnimations} onCheckedChange={setEnableAnimations}/>
      </div>

      {enableAnimations && (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label>Animation Speed (ms)</Label>
            <span className="w-12 text-right">{animationSpeed}ms</span>
          </div>
          <Slider
            value={[animationSpeed]}
            min={100}
            max={500}
            step={50}
            onValueChange={(value) => setAnimationSpeed(value[0])}
          />
        </div>
      )}
    </div>
  )
}
