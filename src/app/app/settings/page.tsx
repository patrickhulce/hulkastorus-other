"use client";

import {AppShell} from "@/components/app-shell";
import {Button} from "@/components/ui/button";
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card";
import {Input} from "@/components/ui/input";
import {Label} from "@/components/ui/label";
import {Table, TableBody, TableCell, TableHead, TableHeader, TableRow} from "@/components/ui/table";
import {Checkbox} from "@/components/ui/checkbox";

export default function Settings() {
  const apiKeys = [
    {
      id: "1",
      label: "default-cli",
      lastUsed: "2 h ago",
      permissions: ["read", "write"],
    },
    {
      id: "2",
      label: "datasets-svc",
      lastUsed: "never",
      permissions: ["read"],
    },
  ];

  return (
    <AppShell>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold">Settings</h1>
          <p className="text-gray-600">Manage your account and preferences</p>
        </div>

        {/* Profile Section */}
        <Card>
          <CardHeader>
            <CardTitle>Profile</CardTitle>
            <CardDescription>Update your personal information</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name</Label>
                <Input id="firstName" defaultValue="Patrick" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name</Label>
                <Input id="lastName" defaultValue="Hulce" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <div className="flex items-center space-x-2">
                <Input id="email" defaultValue="patrick@example.com" />
                <span className="text-sm text-green-600">✓ verified</span>
              </div>
            </div>
            <Button className="bg-green-600 hover:bg-green-700">Save Changes</Button>
          </CardContent>
        </Card>

        {/* Reset Password Section */}
        <Card>
          <CardHeader>
            <CardTitle>Reset Password</CardTitle>
            <CardDescription>Change your account password</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="currentPassword">Current Password</Label>
              <Input id="currentPassword" type="password" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="newPassword">New Password</Label>
              <Input id="newPassword" type="password" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Confirm New Password</Label>
              <Input id="confirmPassword" type="password" />
            </div>
            <Button className="bg-green-600 hover:bg-green-700">Reset Password</Button>
          </CardContent>
        </Card>

        {/* API Keys Section */}
        <Card>
          <CardHeader>
            <CardTitle>API Keys</CardTitle>
            <CardDescription>Manage your API keys for programmatic access</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-8">
              {/* Existing Keys */}
              <div>
                <h4 className="font-medium mb-4">Existing Keys</h4>
                <div className="border rounded-lg">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Label</TableHead>
                        <TableHead>Last Used</TableHead>
                        <TableHead className="w-12"></TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {apiKeys.map((key) => (
                        <TableRow key={key.id}>
                          <TableCell className="font-medium">{key.label}</TableCell>
                          <TableCell>{key.lastUsed}</TableCell>
                          <TableCell>
                            <Button variant="ghost" size="sm">
                              🗑️
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>

              {/* Create New Key */}
              <div>
                <h4 className="font-medium mb-4">Create New Key</h4>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="keyLabel">Label</Label>
                    <Input id="keyLabel" placeholder="Enter key label" />
                  </div>
                  <div className="space-y-2">
                    <Label>Permissions</Label>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <Checkbox id="read" defaultChecked />
                        <Label htmlFor="read">Read</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="write" />
                        <Label htmlFor="write">Write</Label>
                      </div>
                    </div>
                  </div>
                  <Button className="bg-green-600 hover:bg-green-700">➕ Generate & Copy</Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Danger Zone */}
        <Card className="border-red-200">
          <CardHeader>
            <CardTitle className="text-red-600">Danger Zone</CardTitle>
            <CardDescription>Irreversible actions</CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="destructive">🔥 Delete Account</Button>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
