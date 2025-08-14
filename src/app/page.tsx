import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 flex h-16 items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">🦖</span>
            </div>
            <span className="text-xl font-bold">Hulkastorus</span>
          </div>
          <div className="flex items-center space-x-6">
            <Link href="/docs" className="text-sm font-medium hover:text-primary transition-colors">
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

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-24">
        <div className="text-center max-w-4xl mx-auto">
          <div className="mb-8">
            <div className="h-24 w-24 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-6">
              <span className="text-primary-foreground font-bold text-4xl">🦖</span>
            </div>
            <h1 className="text-5xl font-bold tracking-tight mb-6">
              Dev-Friendly Cloud Storage,{" "}
              <span className="text-primary">Hulk-Strong</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Instant public URLs & frictionless CLI / Python uploads — minus the SDK bloat.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/register" className="bg-primary text-primary-foreground px-8 py-3 rounded-lg text-lg font-medium hover:bg-primary/90 transition-colors">
                Request an Invite
              </Link>
              <Link href="/docs" className="border border-border px-8 py-3 rounded-lg text-lg font-medium hover:bg-accent transition-colors">
                Read the Docs
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="text-2xl mb-4">⚡</div>
            <h3 className="text-xl font-semibold mb-2">One-Command Share</h3>
            <p className="text-muted-foreground">
              Ship files at Raptor speed; `hulk put` → link auto-copied & posted to Slack
            </p>
          </div>
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="text-2xl mb-4">↻</div>
            <h3 className="text-xl font-semibold mb-2">Keyless Auth Flow</h3>
            <p className="text-muted-foreground">
              Works with GitHub SSO / cloud IAM; zero keys in CI
            </p>
          </div>
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="text-2xl mb-4">📦</div>
            <h3 className="text-xl font-semibold mb-2">ML-Asset Ready</h3>
            <p className="text-muted-foreground">
              Multipart, resumable uploads; content-addressed caching; MD5 + SHA-256 integrity
            </p>
          </div>
        </div>
      </section>

      {/* Code Example */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="bg-muted/50 border border-border rounded-lg p-6">
            <div className="flex border-b border-border mb-4 pb-2">
              <button className="px-3 py-1 text-sm bg-primary text-primary-foreground rounded-md mr-2">
                Bash
              </button>
              <button className="px-3 py-1 text-sm text-muted-foreground hover:text-foreground">
                Python
              </button>
            </div>
            <div className="font-mono text-sm space-y-1">
              <div>$ hulk put model.ckpt</div>
              <div className="text-primary">https://hulk.st/or.us/abc123</div>
              <div className="text-green-500">— copied to clipboard ✅</div>
            </div>
          </div>
          <div className="bg-card border border-border rounded-lg p-6">
            <blockquote className="text-lg italic mb-4">
              "We swapped S3 presign dance for Hulkastorus in an afternoon. Links just work."
            </blockquote>
            <cite className="text-muted-foreground block mb-4">— ML Infra Lead, VFX Co.</cite>
            <Link href="/register" className="bg-primary text-primary-foreground px-6 py-2 rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors inline-block">
              Request Early Access
            </Link>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Simple Pricing</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {[
            { name: "Free", price: "$0", storage: "10 GB", bandwidth: "50 GB/mo", support: "Community" },
            { name: "Pro", price: "$0", storage: "1 TB", bandwidth: "1 TB/mo", support: "24h SLA" },
            { name: "Tres Commas", price: "$0", storage: "Unlimited", bandwidth: "Unlimited", support: "Dedicated TAM" }
          ].map((plan) => (
            <div key={plan.name} className="bg-card border border-border rounded-lg p-6 text-center">
              <h3 className="text-xl font-semibold mb-2">{plan.name}</h3>
              <div className="text-3xl font-bold mb-4">{plan.price} <span className="text-sm text-muted-foreground">(beta)</span></div>
              <div className="space-y-2 mb-6">
                <div>Storage: {plan.storage}</div>
                <div>Bandwidth: {plan.bandwidth}</div>
                <div>Support: {plan.support}</div>
              </div>
              <Link href="/register" className="bg-primary text-primary-foreground px-6 py-2 rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors inline-block w-full">
                Join Waitlist
              </Link>
            </div>
          ))}
        </div>
      </section>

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
