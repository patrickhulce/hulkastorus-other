import Link from "next/link";

export default function Docs() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 flex h-16 items-center justify-between">
          <div className="flex items-center space-x-2">
            <Link href="/" className="flex items-center space-x-2">
              <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">🦖</span>
              </div>
              <span className="text-xl font-bold">Hulkastorus</span>
            </Link>
          </div>
          <div className="flex items-center space-x-6">
            <Link href="/docs" className="text-sm font-medium text-primary">
              Docs
            </Link>
            <Link href="/login" className="text-sm font-medium hover:text-primary transition-colors">
              Login
            </Link>
            <Link href="/register" className="bg-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
              Get Beta Access
            </Link>
          </div>
        </div>
      </nav>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 border-r border-border bg-muted/50 min-h-[calc(100vh-64px)] p-6">
          <div className="sticky top-20">
            <div className="mb-4">
              <input
                type="search"
                placeholder="Search docs..."
                className="w-full px-3 py-2 border border-border rounded-lg bg-background text-sm"
              />
            </div>
            <nav className="space-y-1">
              <div>
                <h3 className="font-semibold text-sm mb-2 text-muted-foreground uppercase tracking-wide">
                  Getting Started
                </h3>
                <ul className="space-y-1 ml-2">
                  <li><Link href="#introduction" className="text-sm hover:text-primary transition-colors">Introduction</Link></li>
                  <li><Link href="#quick-start" className="text-sm hover:text-primary transition-colors">Quick Start</Link></li>
                  <li><Link href="#authentication" className="text-sm hover:text-primary transition-colors">Authentication</Link></li>
                </ul>
              </div>
              <div className="pt-4">
                <h3 className="font-semibold text-sm mb-2 text-muted-foreground uppercase tracking-wide">
                  API Reference
                </h3>
                <ul className="space-y-1 ml-2">
                  <li><Link href="#upload" className="text-sm hover:text-primary transition-colors">Upload Files</Link></li>
                  <li><Link href="#download" className="text-sm hover:text-primary transition-colors">Download Files</Link></li>
                  <li><Link href="#manage" className="text-sm hover:text-primary transition-colors">Manage Files</Link></li>
                </ul>
              </div>
              <div className="pt-4">
                <h3 className="font-semibold text-sm mb-2 text-muted-foreground uppercase tracking-wide">
                  Help
                </h3>
                <ul className="space-y-1 ml-2">
                  <li><Link href="#faq" className="text-sm hover:text-primary transition-colors">FAQ</Link></li>
                  <li><Link href="#support" className="text-sm hover:text-primary transition-colors">Support</Link></li>
                </ul>
              </div>
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 max-w-4xl">
          <div className="prose prose-neutral dark:prose-invert max-w-none">
            <section id="introduction" className="mb-12">
              <h1 className="text-4xl font-bold mb-6">Documentation</h1>
              <p className="text-xl text-muted-foreground mb-6">
                Welcome to Hulkastorus - the developer-friendly cloud storage service that turns a drag-and-drop 
                or single `curl` command into an immediately usable public URL.
              </p>
            </section>

            <section id="quick-start" className="mb-12">
              <h2 className="text-3xl font-bold mb-4">Quick Start</h2>
              <p className="mb-4">
                Get started with Hulkastorus in minutes. Upload your first file and get a shareable URL instantly.
              </p>
              
              <h3 className="text-xl font-semibold mb-3">1. Get an API Key</h3>
              <p className="mb-4">
                First, sign up for a Hulkastorus account and create an API key from your dashboard.
              </p>
              
              <h3 className="text-xl font-semibold mb-3">2. Upload a File</h3>
              <div className="bg-muted/50 border border-border rounded-lg p-4 mb-4">
                <pre className="text-sm overflow-x-auto">
{`# Upload using curl
curl -X POST https://api.hulkastorus.com/v1/files \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -F "file=@model.ckpt" \\
  -F "permissions=public"`}
                </pre>
              </div>
              
              <h3 className="text-xl font-semibold mb-3">3. Share Your File</h3>
              <p className="mb-4">
                The response will include a public URL you can share immediately:
              </p>
              <div className="bg-muted/50 border border-border rounded-lg p-4 mb-4">
                <pre className="text-sm">
{`{
  "id": "abc123def456",
  "url": "https://hulk.st/d/abc123def456",
  "filename": "model.ckpt",
  "size": 2147483648
}`}
                </pre>
              </div>
            </section>

            <section id="authentication" className="mb-12">
              <h2 className="text-3xl font-bold mb-4">Authentication</h2>
              <p className="mb-4">
                Hulkastorus uses API keys for authentication. You can create and manage API keys from your dashboard.
              </p>
              
              <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4 mb-4">
                <p className="text-sm">
                  <strong>Note:</strong> Keep your API keys secure and never commit them to version control. 
                  Use environment variables or secure key management systems.
                </p>
              </div>
            </section>

            <section id="upload" className="mb-12">
              <h2 className="text-3xl font-bold mb-4">Upload Files</h2>
              <p className="mb-4">
                Upload files using the REST API or through the web interface.
              </p>
              
              <h3 className="text-xl font-semibold mb-3">API Upload</h3>
              <div className="bg-muted/50 border border-border rounded-lg p-4 mb-4">
                <pre className="text-sm overflow-x-auto">
{`POST /api/v1/files
Authorization: Bearer YOUR_API_KEY
Content-Type: multipart/form-data

{
  "file": [file data],
  "directory": "/datasets",
  "permissions": "public",
  "expiry": "7d"
}`}
                </pre>
              </div>
            </section>

            <section id="download" className="mb-12">
              <h2 className="text-3xl font-bold mb-4">Download Files</h2>
              <p className="mb-4">
                Download files using direct URLs or the API.
              </p>
              
              <h3 className="text-xl font-semibold mb-3">Public Downloads</h3>
              <div className="bg-muted/50 border border-border rounded-lg p-4 mb-4">
                <pre className="text-sm">
{`# Direct download
curl https://hulk.st/d/abc123def456 -o model.ckpt`}
                </pre>
              </div>
            </section>

            <section id="manage" className="mb-12">
              <h2 className="text-3xl font-bold mb-4">Manage Files</h2>
              <p className="mb-4">
                Organize your files with directories, set expiration dates, and manage permissions.
              </p>
            </section>

            <section id="faq" className="mb-12">
              <h2 className="text-3xl font-bold mb-4">FAQ</h2>
              
              <h3 className="text-xl font-semibold mb-3">What file types are supported?</h3>
              <p className="mb-4">
                Hulkastorus supports any file type. There are no restrictions on file formats.
              </p>
              
              <h3 className="text-xl font-semibold mb-3">What are the file size limits?</h3>
              <p className="mb-4">
                File size limits depend on your plan. Free accounts can upload files up to 1 GB, 
                while Pro accounts support files up to 10 GB.
              </p>
              
              <h3 className="text-xl font-semibold mb-3">How long are files stored?</h3>
              <p className="mb-4">
                Files are stored indefinitely by default, but you can set expiration dates. 
                Files are automatically deleted after their expiration date.
              </p>
            </section>

            <section id="support" className="mb-12">
              <h2 className="text-3xl font-bold mb-4">Support</h2>
              <p className="mb-4">
                Need help? We're here to support you.
              </p>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-card border border-border rounded-lg p-6">
                  <h3 className="font-semibold mb-2">Community</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Join our community for discussions and help from other users.
                  </p>
                  <Link href="#" className="text-primary text-sm hover:underline">
                    Join Discord →
                  </Link>
                </div>
                
                <div className="bg-card border border-border rounded-lg p-6">
                  <h3 className="font-semibold mb-2">Email Support</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Get direct help from our support team.
                  </p>
                  <Link href="mailto:support@hulkastorus.com" className="text-primary text-sm hover:underline">
                    support@hulkastorus.com →
                  </Link>
                </div>
              </div>
            </section>
          </div>
        </main>
      </div>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/50">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col sm:flex-row justify-between items-center">
            <div className="text-sm text-muted-foreground mb-4 sm:mb-0">
              © 2025 Hulkastorus • Privacy • Terms
            </div>
            <div className="flex space-x-4 text-sm text-muted-foreground">
              <Link href="#" className="hover:text-foreground transition-colors">Twitter</Link>
              <Link href="/docs" className="hover:text-foreground transition-colors">Documentation</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
