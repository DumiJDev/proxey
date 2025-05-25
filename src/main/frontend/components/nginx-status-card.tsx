import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card"
import {CheckCircle, XCircle} from "lucide-react"

interface NginxStatusCardProps {
  isRunning: boolean
}

export function NginxStatusCard({isRunning}: NginxStatusCardProps) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle>Nginx Status</CardTitle>
        <CardDescription>Current service status</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {isRunning ? (
              <CheckCircle className="h-5 w-5 text-green-600"/>
            ) : (
              <XCircle className="h-5 w-5 text-red-600"/>
            )}
            <span className="font-medium">{isRunning ? "Running" : "Stopped"}</span>
          </div>
          <div className="text-sm text-muted-foreground">
            {isRunning ? "Since 2 days ago" : "Stopped 5 minutes ago"}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
