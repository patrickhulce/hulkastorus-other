import Link from "next/link";
import {Button} from "@/components/ui/button";
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card";
import {Input} from "@/components/ui/input";
import {Label} from "@/components/ui/label";

export default function Register() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Top Navigation */}
      <nav className="p-4 flex justify-between items-center">
        <Link href="/" className="flex items-center space-x-2">
          <div className="text-2xl font-bold text-green-600">🦖</div>
          <span className="text-xl font-bold">Hulkastorus</span>
        </Link>
        <Link href="/">
          <Button variant="ghost" size="sm">
            ← Back Home
          </Button>
        </Link>
      </nav>

      {/* Register Form */}
      <div className="flex-1 flex items-center justify-center px-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Join the private beta.</CardTitle>
            <CardDescription>Create your account to get started</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="firstName">First Name</Label>
              <Input id="firstName" type="text" placeholder="Enter your first name" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName">Last Name</Label>
              <Input id="lastName" type="text" placeholder="Enter your last name" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="Enter your email" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" placeholder="Create a password" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Confirm Password</Label>
              <Input id="confirmPassword" type="password" placeholder="Confirm your password" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="inviteCode">Invite Code</Label>
              <Input id="inviteCode" type="text" placeholder="Enter your invite code" />
            </div>
            <Button className="w-full bg-green-600 hover:bg-green-700">🦖 Create Account</Button>
            <div className="text-center text-sm text-gray-600">
              Already registered?{" "}
              <Link href="/login" className="text-green-600 hover:underline">
                Log in →
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Footer */}
      <footer className="p-4 text-center text-sm text-gray-600">
        © 2025 Hulkastorus | ToS | GDPR
      </footer>
    </div>
  );
}
