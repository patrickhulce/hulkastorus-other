import Link from "next/link";
import {Button} from "@/components/ui/button";

export function TopNavbar() {
  return (
    <nav className="flex items-center justify-between p-4 border-b">
      <div className="flex items-center space-x-8">
        <Link href="/" className="flex items-center space-x-2">
          <div className="text-2xl font-bold text-green-600">🦖</div>
          <span className="text-xl font-bold">Hulkastorus</span>
        </Link>
        <div className="hidden md:flex items-center space-x-6">
          <Link href="/docs" className="text-sm font-medium hover:text-green-600">
            Docs
          </Link>
          <Link href="#pricing" className="text-sm font-medium hover:text-green-600">
            Pricing
          </Link>
        </div>
      </div>
      <div className="flex items-center space-x-4">
        <Link href="/login">
          <Button variant="ghost" size="sm">
            Login
          </Button>
        </Link>
        <Link href="/register">
          <Button size="sm" className="bg-green-600 hover:bg-green-700">
            Get Beta
          </Button>
        </Link>
      </div>
    </nav>
  );
}
