import Link from "next/link";

export default function Home() {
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
            <Link href="/docs" className="text-muted-foreground hover:text-foreground">
              Docs
            </Link>
            <a href="#" className="text-muted-foreground hover:text-foreground">
              Pricing
            </a>
            <Link href="/login" className="text-muted-foreground hover:text-foreground">
              Login
            </Link>
            <Link
              href="/register"
              className="bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90"
            >
              Get Beta
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="container mx-auto px-4 py-16">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold mb-6">
            Dev-Friendly Cloud Storage, <span className="text-primary">Hulk-Strong.</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            Instant public URLs & frictionless CLI / Python uploads — minus the SDK bloat.
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/register"
              className="bg-primary text-primary-foreground px-6 py-3 rounded-lg hover:bg-primary/90"
            >
              Request an Invite
            </Link>
            <Link
              href="/docs"
              className="border border-input bg-background px-6 py-3 rounded-lg hover:bg-accent"
            >
              Read the Docs
            </Link>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-6 mt-16">
          <div className="border rounded-lg p-6">
            <div className="text-2xl mb-4">⚡</div>
            <h3 className="font-semibold mb-2">One-Command Share</h3>
            <p className="text-muted-foreground">
              Ship files at Raptor speed; `hulk put` → link auto-copied & posted to Slack
            </p>
          </div>
          <div className="border rounded-lg p-6">
            <div className="text-2xl mb-4">↻</div>
            <h3 className="font-semibold mb-2">Keyless Auth Flow</h3>
            <p className="text-muted-foreground">
              Works with GitHub SSO / cloud IAM; zero keys in CI
            </p>
          </div>
          <div className="border rounded-lg p-6">
            <div className="text-2xl mb-4">📦</div>
            <h3 className="font-semibold mb-2">ML-Asset Ready</h3>
            <p className="text-muted-foreground">
              Multipart, resumable uploads; content-addressed caching; MD5 + SHA-256 integrity
            </p>
          </div>
        </div>

        {/* Code Snippet */}
        <div className="mt-16 max-w-2xl mx-auto">
          <div className="border rounded-lg p-6 bg-muted">
            <div className="flex gap-2 mb-4">
              <button className="px-3 py-1 bg-background rounded text-sm">Bash</button>
              <button className="px-3 py-1 text-muted-foreground text-sm">Python</button>
            </div>
            <pre className="text-sm">
              <code>$ hulk put model.ckpt</code>
              <br />
              <code>https://hulk.st/or.us/abc123</code>
              <br />
              <code>— copied to clipboard ✅</code>
            </pre>
          </div>
        </div>

        {/* Pricing */}
        <div className="mt-16 max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-8">Pricing</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="border rounded-lg p-6">
              <h3 className="font-semibold mb-2">Free</h3>
              <p className="text-2xl font-bold mb-4">
                $0 <span className="text-sm text-muted-foreground">(beta)</span>
              </p>
              <ul className="space-y-2 text-sm">
                <li>10 GB storage</li>
                <li>50 GB/mo bandwidth</li>
                <li>Community support</li>
              </ul>
              <Link
                href="/register"
                className="block mt-4 bg-primary text-primary-foreground text-center py-2 rounded-lg hover:bg-primary/90"
              >
                Get Free
              </Link>
            </div>
            <div className="border rounded-lg p-6 border-primary">
              <h3 className="font-semibold mb-2">Pro</h3>
              <p className="text-2xl font-bold mb-4">
                $0 <span className="text-sm text-muted-foreground">(beta)</span>
              </p>
              <ul className="space-y-2 text-sm">
                <li>1 TB storage</li>
                <li>1 TB/mo bandwidth</li>
                <li>24h SLA support</li>
              </ul>
              <Link
                href="/register"
                className="block mt-4 bg-primary text-primary-foreground text-center py-2 rounded-lg hover:bg-primary/90"
              >
                Join Waitlist
              </Link>
            </div>
            <div className="border rounded-lg p-6">
              <h3 className="font-semibold mb-2">Tres Commas</h3>
              <p className="text-2xl font-bold mb-4">
                $0 <span className="text-sm text-muted-foreground">(beta)</span>
              </p>
              <ul className="space-y-2 text-sm">
                <li>Unlimited storage</li>
                <li>Unlimited bandwidth</li>
                <li>Dedicated TAM</li>
              </ul>
              <a
                href="#"
                className="block mt-4 border border-input text-center py-2 rounded-lg hover:bg-accent"
              >
                Contact Sales
              </a>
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
