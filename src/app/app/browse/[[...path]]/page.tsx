interface FileManagerProps {
  params: Promise<{ path?: string[] }>;
}

export default async function FileManager({ params }: FileManagerProps) {
  const { path = [] } = await params;
  
  // Construct current path
  const currentPath = '/' + path.join('/');
  
  // Placeholder data
  const files = [
    {
      id: '1',
      name: 'model.ckpt',
      type: 'file',
      size: '2.1 GB',
      modified: '2025-01-15 14:12',
      permissions: 'public',
      expires: null,
      icon: '📄'
    },
    {
      id: '2',
      name: 'notes.txt',
      type: 'file',
      size: '4 KB',
      modified: '2025-01-15 14:12',
      permissions: 'private',
      expires: '2025-07-01',
      icon: '📝'
    },
    {
      id: '3',
      name: 'images',
      type: 'directory',
      size: null,
      modified: '2025-01-01',
      permissions: 'private',
      expires: null,
      icon: '📁'
    },
    {
      id: '4',
      name: 'datasets',
      type: 'directory',
      size: null,
      modified: '2025-01-01',
      permissions: 'public',
      expires: null,
      icon: '📁'
    },
  ];

  // Generate breadcrumbs
  const breadcrumbs = [
    { name: 'Home', path: '/app/browse' },
    ...path.map((segment, index) => ({
      name: segment,
      path: '/app/browse/' + path.slice(0, index + 1).join('/')
    }))
  ];

  return (
    <div className="space-y-6">
      {/* Breadcrumbs */}
      <nav className="flex items-center space-x-2 text-sm">
        {breadcrumbs.map((crumb, index) => (
          <div key={crumb.path} className="flex items-center space-x-2">
            {index > 0 && <span className="text-muted-foreground">›</span>}
            {index === breadcrumbs.length - 1 ? (
              <span className="font-medium">{crumb.name}</span>
            ) : (
              <a
                href={crumb.path}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                {crumb.name}
              </a>
            )}
          </div>
        ))}
      </nav>

      {/* Header with actions */}
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <input
              type="search"
              placeholder="Search files..."
              className="pl-8 pr-4 py-2 border border-border rounded-lg bg-background text-sm w-64 focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
            />
            <span className="absolute left-2.5 top-2.5 text-muted-foreground text-sm">🔍</span>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          <button className="bg-secondary text-secondary-foreground px-4 py-2 rounded-lg text-sm font-medium hover:bg-secondary/80 transition-colors">
            New Folder
          </button>
          <button className="bg-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
            Upload
          </button>
        </div>
      </div>

      {/* File table */}
      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/50 border-b border-border">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Size
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Modified
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Permissions
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Expires
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {files.map((file) => (
                <tr key={file.id} className="hover:bg-muted/50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-3">
                      <span className="text-lg">{file.icon}</span>
                      <div>
                        {file.type === 'directory' ? (
                          <a 
                            href={`/app/browse${currentPath === '/' ? '' : currentPath}/${file.name}`}
                            className="font-medium hover:text-primary transition-colors"
                          >
                            {file.name}
                          </a>
                        ) : (
                          <span className="font-medium">{file.name}</span>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground">
                    {file.size || '—'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground">
                    {file.modified}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-1">
                      {file.permissions === 'public' ? (
                        <>
                          <span className="text-sm">🌐</span>
                          <span className="text-sm">Public</span>
                        </>
                      ) : (
                        <>
                          <span className="text-sm">👤</span>
                          <span className="text-sm">Private</span>
                        </>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground">
                    {file.expires ? (
                      <div className="flex items-center space-x-1">
                        <span>⏳</span>
                        <span>{file.expires}</span>
                      </div>
                    ) : (
                      '—'
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-2">
                      <button className="text-primary hover:text-primary/80 text-sm">
                        Copy URL
                      </button>
                      <button className="text-muted-foreground hover:text-foreground text-sm">
                        ⚙️
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Empty state (when no files) */}
      {files.length === 0 && (
        <div className="bg-card border border-border rounded-lg p-12 text-center">
          <div className="space-y-4">
            <div className="mx-auto h-16 w-16 bg-muted rounded-full flex items-center justify-center">
              <span className="text-2xl">📂</span>
            </div>
            <div>
              <h3 className="text-lg font-medium mb-2">No files in this folder</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Upload some files or create a new folder to get started.
              </p>
              <div className="flex justify-center space-x-3">
                <button className="bg-secondary text-secondary-foreground px-4 py-2 rounded-lg text-sm font-medium hover:bg-secondary/80 transition-colors">
                  New Folder
                </button>
                <button className="bg-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
                  Upload Files
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
