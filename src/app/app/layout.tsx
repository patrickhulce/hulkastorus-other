import Link from "next/link";

export default function AppLayout({children}: {children: React.ReactNode}) {
  return (
    <div className="min-h-screen bg-background">
      {/* Top Navigation */}
      <nav className="border-b bg-card">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold">🦖</span>
            </div>
            <span className="font-bold text-xl">Hulkastorus</span>
          </div>

          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
                <span className="text-sm font-medium">JD</span>
              </div>
              <span className="text-sm">John Doe</span>
            </div>
            <Link href="/logout" className="text-sm text-muted-foreground hover:text-foreground">
              Logout
            </Link>
          </div>
        </div>
      </nav>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 border-r bg-card min-h-screen">
          <nav className="p-4 space-y-2">
            <Link
              href="/app/dashboard"
              className="flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-accent text-sm"
            >
              <span>📊</span>
              <span>Dashboard</span>
            </Link>
            <Link
              href="/app/browse"
              className="flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-accent text-sm"
            >
              <span>📁</span>
              <span>Browse Files</span>
            </Link>
            <Link
              href="/app/settings"
              className="flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-accent text-sm"
            >
              <span>⚙️</span>
              <span>Settings</span>
            </Link>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
