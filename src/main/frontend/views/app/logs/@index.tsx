"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar, Download, RefreshCw, Search, AlertTriangle, Info } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar as CalendarComponent } from "@/components/ui/calendar"
import { LogEntry } from "@/components/log-entry"

const logs = [
  {
    id: "1",
    timestamp: "2023-05-22T14:32:10",
    level: "error",
    message: "404 Not Found: /api/missing-endpoint",
    source: "access.log",
    ip: "192.168.1.1",
  },
  {
    id: "2",
    timestamp: "2023-05-22T14:30:05",
    level: "info",
    message: "200 OK: /api/users",
    source: "access.log",
    ip: "192.168.1.2",
  },
  {
    id: "3",
    timestamp: "2023-05-22T14:28:30",
    level: "warning",
    message: "301 Moved Permanently: /old-page",
    source: "access.log",
    ip: "192.168.1.3",
  },
  {
    id: "4",
    timestamp: "2023-05-22T14:25:15",
    level: "error",
    message: "500 Internal Server Error: /api/process",
    source: "error.log",
    ip: "192.168.1.4",
  },
  {
    id: "5",
    timestamp: "2023-05-22T14:20:00",
    level: "info",
    message: "Server started",
    source: "error.log",
    ip: "-",
  },
]

export default function LogsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [date, setDate] = useState<Date | undefined>(new Date())
  const [logLevel, setLogLevel] = useState<string>("all")

  const filteredLogs = logs.filter((log) => {
    const matchesSearch =
      log.message.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.ip.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesLevel = logLevel === "all" || log.level === logLevel

    return matchesSearch && matchesLevel
  })

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Logs</h1>
        <p className="text-muted-foreground">View and analyze Nginx logs</p>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search logs..."
            className="w-full pl-8"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="w-[240px] justify-start text-left font-normal">
                <Calendar className="mr-2 h-4 w-4" />
                {date ? date.toLocaleDateString() : "Pick a date"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
              <CalendarComponent mode="single" selected={date} onSelect={setDate} initialFocus />
            </PopoverContent>
          </Popover>
          <Select value={logLevel} onValueChange={setLogLevel}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Log level" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Levels</SelectItem>
              <SelectItem value="info">Info</SelectItem>
              <SelectItem value="warning">Warning</SelectItem>
              <SelectItem value="error">Error</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="icon">
            <RefreshCw className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon">
            <Download className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <Tabs defaultValue="access">
        <TabsList>
          <TabsTrigger value="access">Access Logs</TabsTrigger>
          <TabsTrigger value="error">Error Logs</TabsTrigger>
        </TabsList>
        <TabsContent value="access" className="mt-6 space-y-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle>Access Logs</CardTitle>
              <CardDescription>HTTP request logs from Nginx</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredLogs
                  .filter((log) => log.source === "access.log")
                  .map((log) => (
                    <LogEntry key={log.id} log={log} />
                  ))}
                {filteredLogs.filter((log) => log.source === "access.log").length === 0 && (
                  <div className="flex flex-col items-center justify-center rounded-lg border border-dashed p-8">
                    <Info className="h-10 w-10 text-muted-foreground" />
                    <h3 className="mt-4 text-lg font-medium">No logs found</h3>
                    <p className="mt-2 text-center text-sm text-muted-foreground">
                      {searchQuery ? "Try a different search term or filter" : "No access logs for the selected date"}
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="error" className="mt-6 space-y-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle>Error Logs</CardTitle>
              <CardDescription>Error and warning logs from Nginx</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredLogs
                  .filter((log) => log.source === "error.log")
                  .map((log) => (
                    <LogEntry key={log.id} log={log} />
                  ))}
                {filteredLogs.filter((log) => log.source === "error.log").length === 0 && (
                  <div className="flex flex-col items-center justify-center rounded-lg border border-dashed p-8">
                    <AlertTriangle className="h-10 w-10 text-muted-foreground" />
                    <h3 className="mt-4 text-lg font-medium">No logs found</h3>
                    <p className="mt-2 text-center text-sm text-muted-foreground">
                      {searchQuery ? "Try a different search term or filter" : "No error logs for the selected date"}
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
