import Link from "next/link";
import MobileNav from "@/components/mobile-nav";

export default function AppLayout({children}: {children: React.ReactNode}) {
  return (
    <div className="min-h-screen bg-background">
      {/* Top Navigation */}
      <nav className="border-b bg-card/50 backdrop-blur supports-[backdrop-filter]:bg-card/50">
        <div className="flex items-center justify-between px-4 py-3 max-w-7xl mx-auto">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">🦖</span>
            </div>
            <span className="font-bold text-xl hidden sm:block">Hulkastorus</span>
          </div>

          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
                <span className="text-sm font-medium">JD</span>
              </div>
              <span className="text-sm hidden sm:block">John Doe</span>
            </div>
            <Link
              href="/logout"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Logout
            </Link>
          </div>
        </div>
      </nav>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 border-r bg-card/50 min-h-[calc(100vh-65px)] hidden md:block">
          <nav className="p-4 space-y-1">
            <Link
              href="/app/dashboard"
              className="flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-accent text-sm transition-colors group"
            >
              <span className="text-lg group-hover:scale-110 transition-transform">📊</span>
              <span>Dashboard</span>
            </Link>
            <Link
              href="/app/browse"
              className="flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-accent text-sm transition-colors group"
            >
              <span className="text-lg group-hover:scale-110 transition-transform">📁</span>
              <span>Browse Files</span>
            </Link>
            <Link
              href="/app/settings"
              className="flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-accent text-sm transition-colors group"
            >
              <span className="text-lg group-hover:scale-110 transition-transform">⚙️</span>
              <span>Settings</span>
            </Link>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-4 md:p-6 max-w-7xl mx-auto w-full">{children}</main>
      </div>

      {/* Mobile Navigation */}
      <MobileNav />
    </div>
  );
}
