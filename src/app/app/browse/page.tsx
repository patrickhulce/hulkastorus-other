import Link from "next/link";

export default function BrowsePage() {
  return (
    <div className="space-y-6">
      {/* Header with Breadcrumbs */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Browse Files</h1>
            {/* Breadcrumbs */}
            <nav className="flex items-center space-x-2 mt-2 text-sm text-muted-foreground">
              <Link href="/app/browse" className="hover:text-foreground transition-colors">
                📁 Root
              </Link>
            </nav>
          </div>
          <div className="flex items-center space-x-3">
            <button className="bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors text-sm">
              New Folder
            </button>
            <button className="bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors text-sm">
              Upload
            </button>
          </div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="flex items-center space-x-4">
        <div className="flex-1 relative">
          <input
            type="text"
            placeholder="Search files..."
            className="w-full pl-10 pr-4 py-2 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary text-sm"
          />
          <span className="absolute left-3 top-2.5 text-muted-foreground">🔍</span>
        </div>
        <button className="px-3 py-2 border border-input rounded-lg hover:bg-accent transition-colors text-sm">
          Filter
        </button>
      </div>

      {/* Files Table */}
      <div className="bg-card border rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/50">
              <tr>
                <th className="text-left p-4 font-medium text-sm">Name</th>
                <th className="text-left p-4 font-medium text-sm hidden md:table-cell">Size</th>
                <th className="text-left p-4 font-medium text-sm hidden lg:table-cell">Modified</th>
                <th className="text-left p-4 font-medium text-sm hidden lg:table-cell">
                  Permissions
                </th>
                <th className="text-left p-4 font-medium text-sm hidden xl:table-cell">Expires</th>
                <th className="text-left p-4 font-medium text-sm w-16">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              <tr className="hover:bg-muted/50 transition-colors">
                <td className="p-4">
                  <div className="flex items-center space-x-3">
                    <span className="text-lg">📄</span>
                    <Link
                      href="/app/browse/model.ckpt"
                      className="font-medium hover:text-primary transition-colors"
                    >
                      model.ckpt
                    </Link>
                  </div>
                </td>
                <td className="p-4 text-sm text-muted-foreground hidden md:table-cell">2.1 GB</td>
                <td className="p-4 text-sm text-muted-foreground hidden lg:table-cell">
                  2025-06-04 14:12
                </td>
                <td className="p-4 hidden lg:table-cell">
                  <span className="text-sm" title="Public">
                    🌐
                  </span>
                </td>
                <td className="p-4 text-sm text-muted-foreground hidden xl:table-cell">—</td>
                <td className="p-4">
                  <button
                    className="text-muted-foreground hover:text-foreground transition-colors"
                    title="More actions"
                  >
                    ⋯
                  </button>
                </td>
              </tr>
              <tr className="hover:bg-muted/50 transition-colors">
                <td className="p-4">
                  <div className="flex items-center space-x-3">
                    <span className="text-lg">📄</span>
                    <span className="font-medium">notes.txt</span>
                  </div>
                </td>
                <td className="p-4 text-sm text-muted-foreground hidden md:table-cell">4 KB</td>
                <td className="p-4 text-sm text-muted-foreground hidden lg:table-cell">
                  2025-06-04 14:12
                </td>
                <td className="p-4 hidden lg:table-cell">
                  <span className="text-sm" title="Private">
                    👤
                  </span>
                </td>
                <td className="p-4 text-sm text-muted-foreground hidden xl:table-cell">
                  2025-07-01
                </td>
                <td className="p-4">
                  <button
                    className="text-muted-foreground hover:text-foreground transition-colors"
                    title="More actions"
                  >
                    ⋯
                  </button>
                </td>
              </tr>
              <tr className="hover:bg-muted/50 transition-colors">
                <td className="p-4">
                  <div className="flex items-center space-x-3">
                    <span className="text-lg">📁</span>
                    <Link
                      href="/app/browse/images"
                      className="font-medium hover:text-primary transition-colors"
                    >
                      images/
                    </Link>
                  </div>
                </td>
                <td className="p-4 text-sm text-muted-foreground hidden md:table-cell">—</td>
                <td className="p-4 text-sm text-muted-foreground hidden lg:table-cell">
                  2025-06-01
                </td>
                <td className="p-4 hidden lg:table-cell">
                  <span className="text-sm" title="Private">
                    👤
                  </span>
                </td>
                <td className="p-4 text-sm text-muted-foreground hidden xl:table-cell">—</td>
                <td className="p-4">
                  <button
                    className="text-muted-foreground hover:text-foreground transition-colors"
                    title="More actions"
                  >
                    ⋯
                  </button>
                </td>
              </tr>
              <tr className="hover:bg-muted/50 transition-colors">
                <td className="p-4">
                  <div className="flex items-center space-x-3">
                    <span className="text-lg">📄</span>
                    <span className="font-medium">dataset.zip</span>
                  </div>
                </td>
                <td className="p-4 text-sm text-muted-foreground hidden md:table-cell">856 MB</td>
                <td className="p-4 text-sm text-muted-foreground hidden lg:table-cell">
                  2025-06-03 09:30
                </td>
                <td className="p-4 hidden lg:table-cell">
                  <span className="text-sm" title="Public">
                    🌐
                  </span>
                </td>
                <td className="p-4 text-sm text-muted-foreground hidden xl:table-cell">
                  2025-09-03
                </td>
                <td className="p-4">
                  <button
                    className="text-muted-foreground hover:text-foreground transition-colors"
                    title="More actions"
                  >
                    ⋯
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Empty State (hidden for now) */}
      <div className="hidden text-center py-12">
        <div className="text-4xl mb-4">📁</div>
        <h3 className="text-lg font-semibold mb-2">No files yet</h3>
        <p className="text-muted-foreground mb-4">Upload your first file to get started</p>
        <button className="bg-primary text-primary-foreground px-6 py-2 rounded-lg hover:bg-primary/90 transition-colors">
          Upload Files
        </button>
      </div>
    </div>
  );
}
