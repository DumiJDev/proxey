"use client"

import type React from "react"
import {useState} from "react"
import {Link, useNavigate} from "react-router"
import {Shield} from "lucide-react"
import {Button} from "@/components/ui/button"
import {Input} from "@/components/ui/input"
import {Label} from "@/components/ui/label"
import {Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle} from "@/components/ui/card"
import {useToast} from "@/hooks/use-toast"

export function LoginForm() {
  const [isLoading, setIsLoading] = useState(false)
  const router = useNavigate()
  const {toast} = useToast()

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsLoading(true)

    // In a real app, this would be a server action to authenticate the user
    setTimeout(() => {
      setIsLoading(false)
      // Simulate successful login
      toast({
        title: "Login successful",
        description: "Welcome to Nginx Manager",
      })
      router("/app")
    }, 1000)
  }

  return (
    <Card className="w-full max-w-md shadow-lg">
      <CardHeader className="space-y-1">
        <div className="flex items-center justify-center mb-2">
          <div className="bg-[#009639] p-2 rounded-full">
            <Shield className="h-6 w-6 text-white"/>
          </div>
        </div>
        <CardTitle className="text-2xl text-center">Nginx Manager</CardTitle>
        <CardDescription className="text-center">Enter your credentials to access your account</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <form onSubmit={onSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" placeholder="name@example.com" required type="email"/>
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="password">Password</Label>
              <Link to="/forgot-password" className="text-sm text-[#009639] hover:underline">
                Forgot password?
              </Link>
            </div>
            <Input id="password" required type="password"/>
          </div>
          <Button type="submit" className="w-full bg-[#009639] hover:bg-[#007d30]" disabled={isLoading}>
            {isLoading ? "Signing in..." : "Sign in"}
          </Button>
        </form>
      </CardContent>
      <CardFooter className="flex flex-col space-y-4">
        <div className="text-sm text-center text-muted-foreground">
          Don&apos;t have an account?{" "}
          <Link to="/register" className="text-[#009639] hover:underline">
            Sign up
          </Link>
        </div>
      </CardFooter>
    </Card>
  )
}
