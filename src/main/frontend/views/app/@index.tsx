import {useState} from "react"
import {Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle} from "@/components/ui/card"
import {Button} from "@/components/ui/button"
import {Badge} from "@/components/ui/badge"
import {Tabs, TabsContent, TabsList, TabsTrigger} from "@/components/ui/tabs"
import {Alert, AlertDescription, AlertTitle} from "@/components/ui/alert"
import {CheckCircle, Database, FileText, PauseCircle, PlayCircle, RefreshCw, Server} from "lucide-react"
import {useToast} from "@/hooks/use-toast"
import {NginxStatusCard} from "@/components/nginx-status-card"
import {StatsCard} from "@/components/stats-card"

export default function DashboardPage() {
  const [isRunning, setIsRunning] = useState(true)
  const {toast} = useToast()

  const handleStart = () => {
    setIsRunning(true)
    toast({
      title: "Nginx Started",
      description: "Nginx service has been started successfully",
    })
  }

  const handleStop = () => {
    setIsRunning(false)
    toast({
      title: "Nginx Stopped",
      description: "Nginx service has been stopped successfully",
    })
  }

  const handleRestart = () => {
    toast({
      title: "Nginx Restarted",
      description: "Nginx service has been restarted successfully",
    })
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">Manage your Nginx service and monitor its status</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <NginxStatusCard isRunning={isRunning}/>
        <StatsCard title="Active Servers" value="12" description="Total configured servers" icon={Server}/>
        <StatsCard title="Upstreams" value="8" description="Configured upstream groups" icon={Database}/>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Service Control</CardTitle>
            <CardDescription>Start, stop, or restart the Nginx service</CardDescription>
          </CardHeader>
          <CardContent className="flex gap-4">
            <Button onClick={handleStart} disabled={isRunning} className="flex-1 bg-green-600 hover:bg-green-700">
              <PlayCircle className="mr-2 h-4 w-4"/>
              Start
            </Button>
            <Button onClick={handleStop} disabled={!isRunning} variant="destructive" className="flex-1">
              <PauseCircle className="mr-2 h-4 w-4"/>
              Stop
            </Button>
            <Button onClick={handleRestart} variant="outline" className="flex-1">
              <RefreshCw className="mr-2 h-4 w-4"/>
              Restart
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Configuration Status</CardTitle>
            <CardDescription>Current configuration status and recent changes</CardDescription>
          </CardHeader>
          <CardContent>
            <Alert className="mb-4">
              <CheckCircle className="h-4 w-4 text-green-600"/>
              <AlertTitle>Configuration is valid</AlertTitle>
              <AlertDescription>Last syntax check passed successfully</AlertDescription>
            </Alert>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Last modified</span>
                <span>Today, 14:32</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Modified by</span>
                <span>Admin User</span>
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <Button variant="outline" className="w-full">
              <FileText className="mr-2 h-4 w-4"/>
              View Configuration
            </Button>
          </CardFooter>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>Recent changes and activities in your Nginx configuration</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all">
            <TabsList className="mb-4">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="config">Configuration</TabsTrigger>
              <TabsTrigger value="server">Server</TabsTrigger>
              <TabsTrigger value="upstream">Upstream</TabsTrigger>
            </TabsList>
            <TabsContent value="all" className="space-y-4">
              <div className="flex items-start gap-4 rounded-lg border p-4">
                <div className="rounded-full bg-blue-100 p-2 dark:bg-blue-900">
                  <FileText className="h-4 w-4 text-blue-600 dark:text-blue-400"/>
                </div>
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium">Configuration file edited</p>
                    <Badge variant="outline">15 min ago</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">nginx.conf was modified by Admin User</p>
                </div>
              </div>
              <div className="flex items-start gap-4 rounded-lg border p-4">
                <div className="rounded-full bg-green-100 p-2 dark:bg-green-900">
                  <Server className="h-4 w-4 text-green-600 dark:text-green-400"/>
                </div>
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium">New server added</p>
                    <Badge variant="outline">2 hours ago</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">api.example.com server was added</p>
                </div>
              </div>
              <div className="flex items-start gap-4 rounded-lg border p-4">
                <div className="rounded-full bg-amber-100 p-2 dark:bg-amber-900">
                  <RefreshCw className="h-4 w-4 text-amber-600 dark:text-amber-400"/>
                </div>
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium">Service restarted</p>
                    <Badge variant="outline">5 hours ago</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">Nginx service was restarted by Admin User</p>
                </div>
              </div>
            </TabsContent>
            <TabsContent value="config" className="space-y-4">
              <div className="flex items-start gap-4 rounded-lg border p-4">
                <div className="rounded-full bg-blue-100 p-2 dark:bg-blue-900">
                  <FileText className="h-4 w-4 text-blue-600 dark:text-blue-400"/>
                </div>
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium">Configuration file edited</p>
                    <Badge variant="outline">15 min ago</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">nginx.conf was modified by Admin User</p>
                </div>
              </div>
            </TabsContent>
            <TabsContent value="server" className="space-y-4">
              <div className="flex items-start gap-4 rounded-lg border p-4">
                <div className="rounded-full bg-green-100 p-2 dark:bg-green-900">
                  <Server className="h-4 w-4 text-green-600 dark:text-green-400"/>
                </div>
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium">New server added</p>
                    <Badge variant="outline">2 hours ago</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">api.example.com server was added</p>
                </div>
              </div>
            </TabsContent>
            <TabsContent value="upstream" className="space-y-4">
              <div className="flex items-center justify-center p-6 text-sm text-muted-foreground">
                No recent upstream activities
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
