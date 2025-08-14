export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Welcome back! Here&apos;s what&apos;s happening with your files.
          </p>
        </div>
      </div>

      {/* Drag and Drop Zone */}
      <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-8 md:p-12 text-center hover:border-primary/50 transition-colors bg-card/50">
        <div className="space-y-4">
          <div className="text-4xl">📁</div>
          <div>
            <h3 className="text-lg font-semibold mb-2">Drop files or click to browse</h3>
            <p className="text-muted-foreground text-sm">
              Upload files up to 10GB. Drag and drop or click to select files.
            </p>
          </div>
          <button className="bg-primary text-primary-foreground px-6 py-2 rounded-lg hover:bg-primary/90 transition-colors text-sm">
            Choose Files
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Recent Uploads */}
        <div className="bg-card border rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Recent Uploads</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-muted rounded-lg hover:bg-muted/80 transition-colors">
              <div className="flex items-center space-x-3">
                <span className="text-lg">📄</span>
                <div>
                  <p className="font-medium text-sm">model.ckpt</p>
                  <p className="text-xs text-muted-foreground">2.1 GB</p>
                </div>
              </div>
              <span className="text-xs text-muted-foreground">2 min ago</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-muted rounded-lg hover:bg-muted/80 transition-colors">
              <div className="flex items-center space-x-3">
                <span className="text-lg">📄</span>
                <div>
                  <p className="font-medium text-sm">dataset.zip</p>
                  <p className="text-xs text-muted-foreground">856 MB</p>
                </div>
              </div>
              <span className="text-xs text-muted-foreground">1 hour ago</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-muted rounded-lg hover:bg-muted/80 transition-colors">
              <div className="flex items-center space-x-3">
                <span className="text-lg">📄</span>
                <div>
                  <p className="font-medium text-sm">screenshot.png</p>
                  <p className="text-xs text-muted-foreground">2.3 MB</p>
                </div>
              </div>
              <span className="text-xs text-muted-foreground">3 hours ago</span>
            </div>
          </div>
        </div>

        {/* Usage Stats */}
        <div className="bg-card border rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Usage Stats</h2>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium">Storage Used</span>
                <span className="text-sm text-muted-foreground">56 GB / 100 GB</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div
                  className="bg-primary h-2 rounded-full transition-all duration-300"
                  style={{width: "56%"}}
                ></div>
              </div>
            </div>

            <div>
              <h3 className="font-medium mb-2 text-sm">Top File Types</h3>
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span>.ckpt</span>
                  <span className="text-muted-foreground">45%</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span>.zip</span>
                  <span className="text-muted-foreground">30%</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span>.jpg</span>
                  <span className="text-muted-foreground">15%</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Expiring Soon</span>
                <span className="text-sm text-orange-600 font-medium">4 files</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-card border rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
        <div className="grid md:grid-cols-3 gap-4">
          <button className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-accent transition-colors group">
            <span className="text-2xl group-hover:scale-110 transition-transform">📁</span>
            <div className="text-left">
              <p className="font-medium text-sm">New Folder</p>
              <p className="text-xs text-muted-foreground">Create a new directory</p>
            </div>
          </button>
          <button className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-accent transition-colors group">
            <span className="text-2xl group-hover:scale-110 transition-transform">🔑</span>
            <div className="text-left">
              <p className="font-medium text-sm">API Keys</p>
              <p className="text-xs text-muted-foreground">Manage your API keys</p>
            </div>
          </button>
          <button className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-accent transition-colors group">
            <span className="text-2xl group-hover:scale-110 transition-transform">📊</span>
            <div className="text-left">
              <p className="font-medium text-sm">Analytics</p>
              <p className="text-xs text-muted-foreground">View detailed usage</p>
            </div>
          </button>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-card border rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4">Recent Activity</h2>
        <div className="space-y-3">
          <div className="flex items-center space-x-3 p-3 bg-muted rounded-lg">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <div className="flex-1">
              <p className="text-sm">
                File uploaded: <span className="font-medium">model.ckpt</span>
              </p>
              <p className="text-xs text-muted-foreground">2 minutes ago</p>
            </div>
          </div>
          <div className="flex items-center space-x-3 p-3 bg-muted rounded-lg">
            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
            <div className="flex-1">
              <p className="text-sm">
                Folder created: <span className="font-medium">datasets/</span>
              </p>
              <p className="text-xs text-muted-foreground">1 hour ago</p>
            </div>
          </div>
          <div className="flex items-center space-x-3 p-3 bg-muted rounded-lg">
            <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
            <div className="flex-1">
              <p className="text-sm">
                File shared: <span className="font-medium">screenshot.png</span>
              </p>
              <p className="text-xs text-muted-foreground">3 hours ago</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
