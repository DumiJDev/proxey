import {AlertTriangle, Info} from "lucide-react"
import {Badge} from "@/components/ui/badge"

interface LogProps {
  id: string
  timestamp: string
  level: string
  message: string
  source: string
  ip: string
}

interface LogEntryProps {
  log: LogProps
}

export function LogEntry({log}: LogEntryProps) {
  const date = new Date(log.timestamp)
  const formattedTime = date.toLocaleTimeString()

  const getLevelBadge = (level: string) => {
    switch (level) {
      case "error":
        return <Badge variant="destructive">Error</Badge>
      case "warning":
        return (
          <Badge variant="outline" className="border-yellow-500 text-yellow-500">
            Warning
          </Badge>
        )
      case "info":
        return (
          <Badge variant="outline" className="border-blue-500 text-blue-500">
            Info
          </Badge>
        )
      default:
        return <Badge variant="outline">Unknown</Badge>
    }
  }

  const getLevelIcon = (level: string) => {
    switch (level) {
      case "error":
      case "warning":
        return <AlertTriangle className="h-4 w-4 text-red-500"/>
      case "info":
        return <Info className="h-4 w-4 text-blue-500"/>
      default:
        return <Info className="h-4 w-4"/>
    }
  }

  return (
    <div className="flex items-start gap-4 rounded-lg border p-4">
      <div className="mt-0.5">{getLevelIcon(log.level)}</div>
      <div className="flex-1 space-y-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-medium">{formattedTime}</span>
          {getLevelBadge(log.level)}
          {log.ip !== "-" && <span className="text-sm text-muted-foreground">from {log.ip}</span>}
        </div>
        <p className="text-sm">{log.message}</p>
      </div>
    </div>
  )
}
