export default function Dashboard() {
  // Placeholder data
  const recentUploads = [
    { id: '1', name: 'model.ckpt', size: '2.1 GB', uploaded: '2 hours ago', url: '#' },
    { id: '2', name: 'dataset.csv', size: '45.6 MB', uploaded: '1 day ago', url: '#' },
    { id: '3', name: 'presentation.pdf', size: '8.2 MB', uploaded: '3 days ago', url: '#' },
  ];

  const usageStats = {
    totalFiles: 156,
    totalUsed: 56, // GB
    totalQuota: 100, // GB
    fileTypes: {
      models: 45,
      datasets: 32,
      images: 28,
      documents: 24,
      other: 27
    }
  };

  const largestFiles = [
    { name: 'llm-weights.bin', size: '8.4 GB', type: 'Model' },
    { name: 'video-dataset.zip', size: '3.2 GB', type: 'Dataset' },
    { name: 'backup-archive.tar.gz', size: '1.8 GB', type: 'Archive' },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome message */}
      <div>
        <h1 className="text-3xl font-bold mb-2">Welcome back, Patrick!</h1>
        <p className="text-muted-foreground">Ready to upload and share some files?</p>
      </div>

      {/* Drag and drop zone */}
      <div className="border-2 border-dashed border-border rounded-lg p-12 text-center hover:border-primary/50 transition-colors cursor-pointer">
        <div className="space-y-4">
          <div className="mx-auto h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center">
            <span className="text-2xl">📤</span>
          </div>
          <div>
            <h3 className="text-lg font-medium mb-2">Drop files or click to browse</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Drag and drop your files here, or click to select files from your computer
            </p>
            <button className="bg-primary text-primary-foreground px-6 py-2 rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
              Browse Files
            </button>
          </div>
        </div>
      </div>

      {/* Stats and recent uploads */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent uploads */}
        <div className="lg:col-span-2 bg-card border border-border rounded-lg p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold">Recent Uploads</h2>
            <a href="/app/browse" className="text-primary text-sm hover:underline">
              View all →
            </a>
          </div>
          
          <div className="space-y-3">
            {recentUploads.map((file) => (
              <div key={file.id} className="flex items-center justify-between py-2">
                <div className="flex items-center space-x-3">
                  <div className="h-8 w-8 bg-muted rounded-lg flex items-center justify-center">
                    <span className="text-xs">📄</span>
                  </div>
                  <div>
                    <p className="font-medium text-sm">{file.name}</p>
                    <p className="text-xs text-muted-foreground">{file.uploaded}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium">{file.size}</p>
                  <button className="text-xs text-primary hover:underline">Copy URL</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Usage stats */}
        <div className="space-y-6">
          {/* Storage usage */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h2 className="text-lg font-semibold mb-4">Storage Usage</h2>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>{usageStats.totalUsed} GB used</span>
                  <span>{usageStats.totalQuota} GB total</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div 
                    className="bg-primary h-2 rounded-full transition-all duration-300"
                    style={{ width: `${(usageStats.totalUsed / usageStats.totalQuota) * 100}%` }}
                  ></div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="text-center p-2 bg-muted rounded">
                  <div className="font-semibold">{usageStats.fileTypes.models}</div>
                  <div className="text-muted-foreground">Models</div>
                </div>
                <div className="text-center p-2 bg-muted rounded">
                  <div className="font-semibold">{usageStats.fileTypes.datasets}</div>
                  <div className="text-muted-foreground">Datasets</div>
                </div>
                <div className="text-center p-2 bg-muted rounded">
                  <div className="font-semibold">{usageStats.fileTypes.images}</div>
                  <div className="text-muted-foreground">Images</div>
                </div>
                <div className="text-center p-2 bg-muted rounded">
                  <div className="font-semibold">{usageStats.fileTypes.documents}</div>
                  <div className="text-muted-foreground">Docs</div>
                </div>
              </div>
            </div>
          </div>

          {/* File count */}
          <div className="bg-card border border-border rounded-lg p-6 text-center">
            <div className="text-3xl font-bold text-primary mb-1">{usageStats.totalFiles}</div>
            <div className="text-sm text-muted-foreground">Total Files</div>
          </div>
        </div>
      </div>

      {/* Largest files */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h2 className="text-lg font-semibold mb-4">Largest Files</h2>
        <div className="space-y-3">
          {largestFiles.map((file, index) => (
            <div key={index} className="flex items-center justify-between py-2">
              <div className="flex items-center space-x-3">
                <div className="h-8 w-8 bg-muted rounded-lg flex items-center justify-center">
                  <span className="text-xs">📦</span>
                </div>
                <div>
                  <p className="font-medium text-sm">{file.name}</p>
                  <p className="text-xs text-muted-foreground">{file.type}</p>
                </div>
              </div>
              <div className="text-sm font-medium">{file.size}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
