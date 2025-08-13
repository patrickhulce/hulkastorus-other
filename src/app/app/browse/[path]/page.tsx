import Link from "next/link";

interface BrowsePathPageProps {
  params: {
    path: string;
  };
}

export default function BrowsePathPage({params}: BrowsePathPageProps) {
  // Decode the path parameter (handles URL encoding)
  const decodedPath = decodeURIComponent(params.path);

  // Split the path into breadcrumb segments
  const pathSegments = decodedPath.split("/").filter(Boolean);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Browse Files</h1>
          <div className="flex items-center space-x-2 mt-2 text-sm text-muted-foreground">
            <span>📁</span>
            <Link href="/app/browse" className="hover:text-foreground">
              /
            </Link>
            {pathSegments.map((segment, index) => (
              <span key={index}>
                <span className="mx-1">/</span>
                {index === pathSegments.length - 1 ? (
                  <span>{segment}</span>
                ) : (
                  <Link
                    href={`/app/browse/${pathSegments.slice(0, index + 1).join("/")}`}
                    className="hover:text-foreground"
                  >
                    {segment}
                  </Link>
                )}
              </span>
            ))}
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
                    <span className="font-medium">screenshot.png</span>
                  </div>
                </td>
                <td className="p-4 text-sm text-muted-foreground">2.3 MB</td>
                <td className="p-4 text-sm text-muted-foreground">2025-06-01 10:30</td>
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
                    <span className="text-lg">📁</span>
                    <Link
                      href={`/app/browse/${decodedPath}/thumbnails`}
                      className="font-medium hover:text-primary"
                    >
                      thumbnails/
                    </Link>
                  </div>
                </td>
                <td className="p-4 text-sm text-muted-foreground">—</td>
                <td className="p-4 text-sm text-muted-foreground">2025-05-28</td>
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

      {/* Empty State (when no files) */}
      {false && (
        <div className="text-center py-12">
          <div className="text-4xl mb-4">📁</div>
          <h3 className="text-lg font-semibold mb-2">This folder is empty</h3>
          <p className="text-muted-foreground mb-4">
            Upload files or create a new folder to get started.
          </p>
          <div className="flex gap-3 justify-center">
            <button className="bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors">
              Upload Files
            </button>
            <button className="border border-input px-4 py-2 rounded-lg hover:bg-accent transition-colors">
              New Folder
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
