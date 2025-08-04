import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card"
import type {LucideIcon} from "lucide-react"

interface StatsCardProps {
  title: string
  value: string
  description: string
  icon: LucideIcon
}

export function StatsCard({title, value, description, icon: Icon}: StatsCardProps) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold">{value}</div>
          <div className="rounded-full bg-muted p-2">
            <Icon className="h-5 w-5 text-[#009639]"/>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
