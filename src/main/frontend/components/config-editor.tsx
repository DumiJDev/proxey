"use client"

import {useEffect, useState} from "react"

interface ConfigEditorProps {
  value: string
  onChange: (value: string) => void
}

export function ConfigEditor({value, onChange}: ConfigEditorProps) {
  const [mounted, setMounted] = useState(false)

  // This is a simplified editor for the demo
  // In a real app, you would use a proper code editor like Monaco or CodeMirror
  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="h-full w-full bg-muted p-4">
        <div className="h-full w-full animate-pulse rounded-md bg-muted-foreground/10"></div>
      </div>
    )
  }

  return (
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="h-full w-full resize-none bg-muted p-4 font-mono text-sm focus:outline-none"
      spellCheck={false}
    />
  )
}
