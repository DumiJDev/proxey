"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { useToast } from "@/components/ui/use-toast"
import { ArrowLeft, Save, Trash2, Shield, UserCog, User } from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

export default function UserDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const { toast } = useToast()
  const [activeTab, setActiveTab] = useState("general")

  const isNewUser = params.id === "new"

  const [userData, setUserData] = useState({
    name: isNewUser ? "" : "John Doe",
    email: isNewUser ? "" : "john@example.com",
    role: isNewUser ? "viewer" : "editor",
    status: isNewUser ? "active" : "active",
  })

  const [permissions, setPermissions] = useState({
    viewServers: true,
    editServers: userData.role !== "viewer",
    viewUpstreams: true,
    editUpstreams: userData.role !== "viewer",
    viewLogs: true,
    manageUsers: userData.role === "admin",
    viewSettings: true,
    editSettings: userData.role === "admin",
  })

  const handleSave = () => {
    toast({
      title: isNewUser ? "User created" : "User updated",
      description: `User ${userData.name} has been ${isNewUser ? "created" : "updated"} successfully`,
    })
    router.push("/dashboard/users")
  }

  const handleRoleChange = (role: string) => {
    setUserData({ ...userData, role })

    // Update permissions based on role
    if (role === "admin") {
      setPermissions({
        ...permissions,
        editServers: true,
        editUpstreams: true,
        manageUsers: true,
        editSettings: true,
      })
    } else if (role === "editor") {
      setPermissions({
        ...permissions,
        editServers: true,
        editUpstreams: true,
        manageUsers: false,
        editSettings: false,
      })
    } else {
      // viewer
      setPermissions({
        ...permissions,
        editServers: false,
        editUpstreams: false,
        manageUsers: false,
        editSettings: false,
      })
    }
  }

  const getInitials = (name: string) => {
    if (!name) return "NU"
    return name
      .split(" ")
      .map((part) => part[0])
      .join("")
      .toUpperCase()
  }

  const getRoleIcon = (role: string) => {
    switch (role) {
      case "admin":
        return <Shield className="h-5 w-5 text-red-500" />
      case "editor":
        return <UserCog className="h-5 w-5 text-amber-500" />
      default:
        return <User className="h-5 w-5 text-blue-500" />
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" onClick={() => router.push("/dashboard/users")}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">{isNewUser ? "Create User" : "Edit User"}</h1>
            <p className="text-muted-foreground">
              {isNewUser ? "Add a new user to the system" : `Editing user ${userData.name}`}
            </p>
          </div>
        </div>
        <Button onClick={handleSave}>
          <Save className="mr-2 h-4 w-4" />
          Save User
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-2 space-y-6">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="general">General</TabsTrigger>
              <TabsTrigger value="permissions">Permissions</TabsTrigger>
              <TabsTrigger value="security">Security</TabsTrigger>
            </TabsList>

            <TabsContent value="general" className="space-y-4 pt-4">
              <Card>
                <CardHeader>
                  <CardTitle>User Information</CardTitle>
                  <CardDescription>Basic information about the user</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="user-name">Full Name</Label>
                      <Input
                        id="user-name"
                        value={userData.name}
                        onChange={(e) => setUserData({ ...userData, name: e.target.value })}
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="user-email">Email</Label>
                      <Input
                        id="user-email"
                        type="email"
                        value={userData.email}
                        onChange={(e) => setUserData({ ...userData, email: e.target.value })}
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="user-role">Role</Label>
                      <Select value={userData.role} onValueChange={handleRoleChange}>
                        <SelectTrigger id="user-role">
                          <SelectValue placeholder="Select role" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="admin">Administrator</SelectItem>
                          <SelectItem value="editor">Editor</SelectItem>
                          <SelectItem value="viewer">Viewer</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="user-status">Status</Label>
                      <Select value={userData.status} onValueChange={(status) => setUserData({ ...userData, status })}>
                        <SelectTrigger id="user-status">
                          <SelectValue placeholder="Select status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="active">Active</SelectItem>
                          <SelectItem value="inactive">Inactive</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  {!isNewUser && (
                    <div className="flex items-center justify-between pt-4">
                      <div className="space-y-0.5">
                        <Label>Account Created</Label>
                        <p className="text-sm text-muted-foreground">May 15, 2023</p>
                      </div>
                      <div className="space-y-0.5 text-right">
                        <Label>Last Active</Label>
                        <p className="text-sm text-muted-foreground">2 hours ago</p>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="permissions" className="space-y-4 pt-4">
              <Card>
                <CardHeader>
                  <CardTitle>User Permissions</CardTitle>
                  <CardDescription>Configure what this user can access</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <h3 className="text-sm font-medium">Server Management</h3>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="view-servers"
                          checked={permissions.viewServers}
                          onCheckedChange={(checked) =>
                            setPermissions({ ...permissions, viewServers: checked as boolean })
                          }
                        />
                        <Label htmlFor="view-servers">View Servers</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="edit-servers"
                          checked={permissions.editServers}
                          onCheckedChange={(checked) =>
                            setPermissions({ ...permissions, editServers: checked as boolean })
                          }
                        />
                        <Label htmlFor="edit-servers">Edit Servers</Label>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-sm font-medium">Upstream Management</h3>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="view-upstreams"
                          checked={permissions.viewUpstreams}
                          onCheckedChange={(checked) =>
                            setPermissions({ ...permissions, viewUpstreams: checked as boolean })
                          }
                        />
                        <Label htmlFor="view-upstreams">View Upstreams</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="edit-upstreams"
                          checked={permissions.editUpstreams}
                          onCheckedChange={(checked) =>
                            setPermissions({ ...permissions, editUpstreams: checked as boolean })
                          }
                        />
                        <Label htmlFor="edit-upstreams">Edit Upstreams</Label>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-sm font-medium">System Access</h3>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="view-logs"
                          checked={permissions.viewLogs}
                          onCheckedChange={(checked) =>
                            setPermissions({ ...permissions, viewLogs: checked as boolean })
                          }
                        />
                        <Label htmlFor="view-logs">View Logs</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="manage-users"
                          checked={permissions.manageUsers}
                          onCheckedChange={(checked) =>
                            setPermissions({ ...permissions, manageUsers: checked as boolean })
                          }
                        />
                        <Label htmlFor="manage-users">Manage Users</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="view-settings"
                          checked={permissions.viewSettings}
                          onCheckedChange={(checked) =>
                            setPermissions({ ...permissions, viewSettings: checked as boolean })
                          }
                        />
                        <Label htmlFor="view-settings">View Settings</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="edit-settings"
                          checked={permissions.editSettings}
                          onCheckedChange={(checked) =>
                            setPermissions({ ...permissions, editSettings: checked as boolean })
                          }
                        />
                        <Label htmlFor="edit-settings">Edit Settings</Label>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="security" className="space-y-4 pt-4">
              <Card>
                <CardHeader>
                  <CardTitle>Security Settings</CardTitle>
                  <CardDescription>Manage user security settings</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {isNewUser ? (
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="user-password">Password</Label>
                        <Input id="user-password" type="password" placeholder="••••••••" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="user-confirm-password">Confirm Password</Label>
                        <Input id="user-confirm-password" type="password" placeholder="••••••••" />
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <Button variant="outline" className="w-full">
                        Reset Password
                      </Button>
                      <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                          <Label htmlFor="force-password-change">Force Password Change</Label>
                          <p className="text-sm text-muted-foreground">
                            User will be required to change password on next login
                          </p>
                        </div>
                        <Switch id="force-password-change" />
                      </div>
                    </div>
                  )}
                  <div className="flex items-center justify-between pt-4">
                    <div className="space-y-0.5">
                      <Label htmlFor="two-factor">Two-Factor Authentication</Label>
                      <p className="text-sm text-muted-foreground">Require two-factor authentication for this user</p>
                    </div>
                    <Switch id="two-factor" />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="api-access">API Access</Label>
                      <p className="text-sm text-muted-foreground">Allow this user to access the API</p>
                    </div>
                    <Switch id="api-access" defaultChecked={userData.role === "admin"} />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>User Profile</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center space-y-4">
              <Avatar className="h-24 w-24">
                <AvatarFallback
                  className={
                    userData.role === "admin"
                      ? "bg-red-100 text-red-700 text-xl"
                      : userData.role === "editor"
                        ? "bg-amber-100 text-amber-700 text-xl"
                        : "bg-blue-100 text-blue-700 text-xl"
                  }
                >
                  {getInitials(userData.name)}
                </AvatarFallback>
              </Avatar>
              <div className="text-center">
                <h3 className="text-lg font-medium">{userData.name || "New User"}</h3>
                <p className="text-sm text-muted-foreground">{userData.email || "No email set"}</p>
              </div>
              <div className="flex items-center gap-2">
                {getRoleIcon(userData.role)}
                <span className="capitalize">{userData.role}</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {!isNewUser && (
                <>
                  <Button variant="outline" className="w-full justify-start">
                    View Activity Log
                  </Button>
                  <Button variant="destructive" className="w-full justify-start">
                    <Trash2 className="mr-2 h-4 w-4" />
                    Delete User
                  </Button>
                </>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
