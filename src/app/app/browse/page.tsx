import Link from "next/link";

export default function BrowsePage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Browse Files</h1>
          <div className="flex items-center space-x-2 mt-2 text-sm text-muted-foreground">
            <span>📁</span>
            <span>/</span>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <button className="bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors">
            New Folder
          </button>
          <button className="bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors">
            Upload
          </button>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="flex items-center space-x-4">
        <div className="flex-1 relative">
          <input
            type="text"
            placeholder="Search files..."
            className="w-full pl-10 pr-4 py-2 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <span className="absolute left-3 top-2.5">🔍</span>
        </div>
      </div>

      {/* Files Table */}
      <div className="bg-card border rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/50">
              <tr>
                <th className="text-left p-4 font-medium">Name</th>
                <th className="text-left p-4 font-medium">Size</th>
                <th className="text-left p-4 font-medium">Modified</th>
                <th className="text-left p-4 font-medium">Permissions</th>
                <th className="text-left p-4 font-medium">Expires</th>
                <th className="text-left p-4 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              <tr className="hover:bg-muted/50">
                <td className="p-4">
                  <div className="flex items-center space-x-3">
                    <span className="text-lg">📄</span>
                    <Link href="/app/browse/model.ckpt" className="font-medium hover:text-primary">
                      model.ckpt
                    </Link>
                  </div>
                </td>
                <td className="p-4 text-sm text-muted-foreground">2.1 GB</td>
                <td className="p-4 text-sm text-muted-foreground">2025-06-04 14:12</td>
                <td className="p-4">
                  <span className="text-sm">🌐</span>
                </td>
                <td className="p-4 text-sm text-muted-foreground">—</td>
                <td className="p-4">
                  <button className="text-muted-foreground hover:text-foreground">⋯</button>
                </td>
              </tr>
              <tr className="hover:bg-muted/50">
                <td className="p-4">
                  <div className="flex items-center space-x-3">
                    <span className="text-lg">📄</span>
                    <span className="font-medium">notes.txt</span>
                  </div>
                </td>
                <td className="p-4 text-sm text-muted-foreground">4 KB</td>
                <td className="p-4 text-sm text-muted-foreground">2025-06-04 14:12</td>
                <td className="p-4">
                  <span className="text-sm">👤</span>
                </td>
                <td className="p-4 text-sm text-muted-foreground">2025-07-01</td>
                <td className="p-4">
                  <button className="text-muted-foreground hover:text-foreground">⋯</button>
                </td>
              </tr>
              <tr className="hover:bg-muted/50">
                <td className="p-4">
                  <div className="flex items-center space-x-3">
                    <span className="text-lg">📁</span>
                    <Link href="/app/browse/images" className="font-medium hover:text-primary">
                      images/
                    </Link>
                  </div>
                </td>
                <td className="p-4 text-sm text-muted-foreground">—</td>
                <td className="p-4 text-sm text-muted-foreground">2025-06-01</td>
                <td className="p-4">
                  <span className="text-sm">👤</span>
                </td>
                <td className="p-4 text-sm text-muted-foreground">—</td>
                <td className="p-4">
                  <button className="text-muted-foreground hover:text-foreground">⋯</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
