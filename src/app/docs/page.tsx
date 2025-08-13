import Link from "next/link";

export default function DocsPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Top Navigation */}
      <nav className="border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold">🦖</span>
            </div>
            <span className="font-bold text-xl">Hulkastorus</span>
          </div>
          <div className="flex items-center space-x-4">
            <Link href="/" className="text-muted-foreground hover:text-foreground">
              ← Back to Home
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-8">Documentation</h1>

          <div className="prose prose-lg max-w-none">
            <p className="text-xl text-muted-foreground mb-8">
              Welcome to the Hulkastorus documentation. Learn how to use our dev-friendly cloud
              storage service.
            </p>

            <h2 className="text-2xl font-semibold mt-12 mb-6">Quick Start</h2>
            <div className="bg-muted p-6 rounded-lg mb-8">
              <h3 className="font-semibold mb-4">Install the CLI</h3>
              <pre className="bg-background p-4 rounded text-sm overflow-x-auto">
                <code>npm install -g @hulkastorus/cli</code>
              </pre>
            </div>

            <h2 className="text-2xl font-semibold mt-12 mb-6">Basic Usage</h2>
            <div className="space-y-6">
              <div className="bg-muted p-6 rounded-lg">
                <h3 className="font-semibold mb-4">Upload a file</h3>
                <pre className="bg-background p-4 rounded text-sm overflow-x-auto">
                  <code>hulk put my-file.zip</code>
                </pre>
                <p className="text-sm text-muted-foreground mt-2">
                  This will upload your file and return a public URL.
                </p>
              </div>

              <div className="bg-muted p-6 rounded-lg">
                <h3 className="font-semibold mb-4">Upload with custom permissions</h3>
                <pre className="bg-background p-4 rounded text-sm overflow-x-auto">
                  <code>hulk put --private my-file.zip</code>
                </pre>
                <p className="text-sm text-muted-foreground mt-2">
                  Upload a file with private permissions (requires authentication to access).
                </p>
              </div>

              <div className="bg-muted p-6 rounded-lg">
                <h3 className="font-semibold mb-4">Set expiration</h3>
                <pre className="bg-background p-4 rounded text-sm overflow-x-auto">
                  <code>hulk put --expires 7d my-file.zip</code>
                </pre>
                <p className="text-sm text-muted-foreground mt-2">
                  Upload a file that will be automatically deleted after 7 days.
                </p>
              </div>
            </div>

            <h2 className="text-2xl font-semibold mt-12 mb-6">API Reference</h2>
            <p className="text-muted-foreground mb-6">
              For programmatic access, use our REST API endpoints.
            </p>

            <div className="bg-muted p-6 rounded-lg">
              <h3 className="font-semibold mb-4">Upload via API</h3>
              <pre className="bg-background p-4 rounded text-sm overflow-x-auto">
                <code>{`POST /api/v1/files
Content-Type: application/json

{
  "filename": "my-file.zip",
  "size_bytes": 1048576,
  "mime_type": "application/zip"
}`}</code>
              </pre>
            </div>

            <h2 className="text-2xl font-semibold mt-12 mb-6">Authentication</h2>
            <p className="text-muted-foreground mb-6">
              Hulkastorus supports multiple authentication methods for different use cases.
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="border rounded-lg p-6">
                <h3 className="font-semibold mb-2">API Keys</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Generate API keys in your dashboard for programmatic access.
                </p>
                <Link href="/app/settings" className="text-primary hover:underline text-sm">
                  Manage API Keys →
                </Link>
              </div>

              <div className="border rounded-lg p-6">
                <h3 className="font-semibold mb-2">OAuth</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Use GitHub SSO for seamless authentication in CI/CD pipelines.
                </p>
                <Link href="/login" className="text-primary hover:underline text-sm">
                  Sign in with GitHub →
                </Link>
              </div>
            </div>

            <h2 className="text-2xl font-semibold mt-12 mb-6">Examples</h2>
            <div className="space-y-6">
              <div className="bg-muted p-6 rounded-lg">
                <h3 className="font-semibold mb-4">Python Integration</h3>
                <pre className="bg-background p-4 rounded text-sm overflow-x-auto">
                  <code>{`import requests

# Upload a file
with open('model.ckpt', 'rb') as f:
    response = requests.post(
        'https://api.hulkastorus.com/api/v1/files',
        headers={'Authorization': 'Bearer YOUR_API_KEY'},
        json={
            'filename': 'model.ckpt',
            'size_bytes': os.path.getsize('model.ckpt'),
            'mime_type': 'application/octet-stream'
        }
    )

    upload_url = response.json()['upload_url']
    requests.put(upload_url, data=f)`}</code>
                </pre>
              </div>

              <div className="bg-muted p-6 rounded-lg">
                <h3 className="font-semibold mb-4">CI/CD Pipeline</h3>
                <pre className="bg-background p-4 rounded text-sm overflow-x-auto">
                  <code>{`# GitHub Actions example
- name: Upload artifacts
  run: |
    hulk put dist/app.zip --expires 30d
  env:
    HULKASTORUS_API_KEY: \${{ secrets.HULKASTORUS_API_KEY }}`}</code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t mt-16">
        <div className="container mx-auto px-4 py-8 text-center text-muted-foreground">
          <p>© 2025 Hulkastorus • Privacy • Terms • Twitter</p>
        </div>
      </footer>
    </div>
  );
}
