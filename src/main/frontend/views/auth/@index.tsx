import {LoginForm} from "@/components/login-form"

export default function Home() {
  // In a real app, check if user is authenticated and redirect to dashboard
  // For demo purposes, we'll just show the login page
  // const isAuthenticated = await checkAuth()
  // if (isAuthenticated) redirect("/app")

  return (
    <main
      className="flex min-h-screen flex-col items-center justify-center p-4 bg-gradient-to-b from-white to-gray-100 dark:from-gray-950 dark:to-gray-900">
      <LoginForm/>
    </main>
  )
}
