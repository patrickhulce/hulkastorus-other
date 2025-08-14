import Link from "next/link";
import { ReactNode } from "react";

interface AppLayoutProps {
  children: ReactNode;
}

export default function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="min-h-screen bg-background">
      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-sidebar border-r border-sidebar-border min-h-screen">
          <div className="p-6">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2 mb-8">
              <div className="h-8 w-8 bg-sidebar-primary rounded-lg flex items-center justify-center">
                <span className="text-sidebar-primary-foreground font-bold text-sm">🦖</span>
              </div>
              <span className="text-xl font-bold text-sidebar-foreground">Hulkastorus</span>
            </Link>

            {/* Navigation */}
            <nav className="space-y-2">
              <Link
                href="/app/dashboard"
                className="flex items-center space-x-3 px-3 py-2 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors"
              >
                <span className="text-lg">📊</span>
                <span>Dashboard</span>
              </Link>
              
              <Link
                href="/app/browse"
                className="flex items-center space-x-3 px-3 py-2 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors"
              >
                <span className="text-lg">📁</span>
                <span>File Manager</span>
              </Link>
              
              <Link
                href="/app/settings"
                className="flex items-center space-x-3 px-3 py-2 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors"
              >
                <span className="text-lg">⚙️</span>
                <span>Settings</span>
              </Link>
            </nav>
          </div>

          {/* User section at bottom */}
          <div className="absolute bottom-0 w-64 p-6 border-t border-sidebar-border">
            <div className="flex items-center space-x-3">
              <div className="h-8 w-8 bg-sidebar-accent rounded-full flex items-center justify-center">
                <span className="text-sidebar-accent-foreground text-sm font-medium">PH</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-sidebar-foreground truncate">Patrick Hulce</p>
                <p className="text-xs text-sidebar-foreground/70 truncate">patrick@example.com</p>
              </div>
              <Link
                href="/logout"
                className="text-sidebar-foreground/70 hover:text-sidebar-foreground text-sm"
                title="Logout"
              >
                ↗️
              </Link>
            </div>
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 min-h-screen">
          {/* Email verification banner (placeholder) */}
          <div className="bg-yellow-50 dark:bg-yellow-900/20 border-b border-yellow-200 dark:border-yellow-800 px-6 py-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="text-yellow-600 dark:text-yellow-400 text-sm">⚠️</span>
                <span className="text-sm text-yellow-800 dark:text-yellow-200">
                  Please verify your email address to upload files.
                </span>
              </div>
              <button className="text-yellow-600 dark:text-yellow-400 hover:text-yellow-800 dark:hover:text-yellow-200 text-sm font-medium">
                Resend verification email
              </button>
            </div>
          </div>

          {/* Page content */}
          <div className="p-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
