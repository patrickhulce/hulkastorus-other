export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Dashboard</h1>
      </div>

      {/* Drag and Drop Zone */}
      <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-12 text-center hover:border-primary/50 transition-colors">
        <div className="space-y-4">
          <div className="text-4xl">📁</div>
          <div>
            <h3 className="text-lg font-semibold mb-2">Drop files or click to browse</h3>
            <p className="text-muted-foreground">
              Upload files up to 10GB. Drag and drop or click to select files.
            </p>
          </div>
          <button className="bg-primary text-primary-foreground px-6 py-2 rounded-lg hover:bg-primary/90 transition-colors">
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
            <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
              <div className="flex items-center space-x-3">
                <span className="text-lg">📄</span>
                <div>
                  <p className="font-medium">model.ckpt</p>
                  <p className="text-sm text-muted-foreground">2.1 GB</p>
                </div>
              </div>
              <span className="text-sm text-muted-foreground">2 min ago</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
              <div className="flex items-center space-x-3">
                <span className="text-lg">📄</span>
                <div>
                  <p className="font-medium">dataset.zip</p>
                  <p className="text-sm text-muted-foreground">856 MB</p>
                </div>
              </div>
              <span className="text-sm text-muted-foreground">1 hour ago</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
              <div className="flex items-center space-x-3">
                <span className="text-lg">📄</span>
                <div>
                  <p className="font-medium">screenshot.png</p>
                  <p className="text-sm text-muted-foreground">2.3 MB</p>
                </div>
              </div>
              <span className="text-sm text-muted-foreground">3 hours ago</span>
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
                <div className="bg-primary h-2 rounded-full" style={{width: "56%"}}></div>
              </div>
            </div>

            <div>
              <h3 className="font-medium mb-2">Top File Types</h3>
              <div className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span>.ckpt</span>
                  <span className="text-muted-foreground">45%</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>.zip</span>
                  <span className="text-muted-foreground">30%</span>
                </div>
                <div className="flex justify-between text-sm">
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
          <button className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-accent transition-colors">
            <span className="text-2xl">📁</span>
            <div className="text-left">
              <p className="font-medium">New Folder</p>
              <p className="text-sm text-muted-foreground">Create a new directory</p>
            </div>
          </button>
          <button className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-accent transition-colors">
            <span className="text-2xl">🔑</span>
            <div className="text-left">
              <p className="font-medium">API Keys</p>
              <p className="text-sm text-muted-foreground">Manage your API keys</p>
            </div>
          </button>
          <button className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-accent transition-colors">
            <span className="text-2xl">📊</span>
            <div className="text-left">
              <p className="font-medium">Analytics</p>
              <p className="text-sm text-muted-foreground">View detailed usage</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
