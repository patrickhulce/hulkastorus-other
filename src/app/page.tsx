import Link from "next/link";
import {Button} from "@/components/ui/button";
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card";
import {Badge} from "@/components/ui/badge";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-gray-800 bg-gray-950/95 backdrop-blur supports-[backdrop-filter]:bg-gray-950/60">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center space-x-2">
            <div className="h-8 w-8 rounded bg-gradient-to-br from-blue-500 to-purple-600" />
            <span className="text-xl font-bold">Hulkastorus</span>
          </div>
          <div className="hidden md:flex items-center space-x-6">
            <Link href="/docs" className="text-gray-300 hover:text-white transition-colors">
              Docs
            </Link>
            <Link href="#pricing" className="text-gray-300 hover:text-white transition-colors">
              Pricing
            </Link>
            <Link href="/login" className="text-gray-300 hover:text-white transition-colors">
              Login
            </Link>
            <Button asChild className="bg-blue-600 hover:bg-blue-700">
              <a href="mailto:invites@hulkastor.us">Request Invite</a>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <div className="mx-auto max-w-4xl">
          {/* Mascot placeholder - hexagonal logo */}
          <div className="mx-auto mb-8 h-24 w-24 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
            <div
              className="h-16 w-16 rounded bg-white/20"
              style={{
                clipPath: "polygon(30% 0%, 70% 0%, 100% 50%, 70% 100%, 30% 100%, 0% 50%)",
              }}
            />
          </div>

          <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-6xl">
            Cloud storage without the overhead
          </h1>
          <p className="mb-8 text-xl text-gray-400 max-w-2xl mx-auto">
            Skip the buckets, regions, and SDKs. Drag, drop, curl. Get a stable URL backed by
            Cloudflare R2.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
              <a href="mailto:invites@hulkastor.us">Request Invite</a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-gray-600 text-gray-300 hover:bg-gray-800"
            >
              <Link href="/docs">Read the Docs</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-3 gap-8">
          <Card className="bg-gray-900 border-gray-800">
            <CardHeader>
              <CardTitle className="text-white">Drag & Drop Simple</CardTitle>
              <CardDescription className="text-gray-400">
                Upload files through our minimal web UI or with a single curl command
              </CardDescription>
            </CardHeader>
            <CardContent className="text-gray-300">
              No SDKs, no buckets, no regions to configure. Just upload and get your URL.
            </CardContent>
          </Card>

          <Card className="bg-gray-900 border-gray-800">
            <CardHeader>
              <CardTitle className="text-white">Stable URLs</CardTitle>
              <CardDescription className="text-gray-400">
                Every file gets a permanent, curlable URL backed by Cloudflare R2
              </CardDescription>
            </CardHeader>
            <CardContent className="text-gray-300">
              No OAuth, no hidden IDs. Share links that work everywhere, including headless servers.
            </CardContent>
          </Card>

          <Card className="bg-gray-900 border-gray-800">
            <CardHeader>
              <CardTitle className="text-white">Smart Defaults</CardTitle>
              <CardDescription className="text-gray-400">
                Optional privacy and expiry rules for advanced cases, invisible for simple ones
              </CardDescription>
            </CardHeader>
            <CardContent className="text-gray-300">
              Public by default with optional per-directory permissions and automatic cleanup.
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Code Example */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-8">Simple API</h2>
          <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-gray-400">Upload a file</span>
              <Button size="sm" variant="ghost" className="text-gray-400 hover:text-white">
                Copy
              </Button>
            </div>
            <pre className="text-green-400 text-sm overflow-x-auto">{`# Upload any file and get a stable URL
curl -X POST https://hulkastor.us/api/upload \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -F "file=@massive-database.sqlite"

# Returns: {"url": "https://cdn.hulkastor.us/abc123/massive-database.sqlite"}`}</pre>
          </div>
        </div>
      </section>

      {/* Logo Carousel */}
      <section className="container mx-auto px-4 py-16">
        <h3 className="text-center text-gray-400 mb-8">Trusted by developers at</h3>
        <div className="flex justify-center items-center space-x-12 opacity-50">
          <div className="text-2xl font-bold text-gray-600">Hooli</div>
          <div className="text-2xl font-bold text-gray-600">Pied Piper</div>
          <div className="text-2xl font-bold text-gray-600">Enron</div>
          <div className="text-2xl font-bold text-gray-600">Theranos</div>
          <div className="text-2xl font-bold text-gray-600">Weyland Corp</div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-4">Simple Pricing</h2>
          <p className="text-center text-gray-400 mb-12">All plans are free during beta</p>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-gray-900 border-gray-800">
              <CardHeader>
                <CardTitle className="text-white">Free</CardTitle>
                <CardDescription className="text-gray-400">
                  Perfect for personal projects
                </CardDescription>
                <div className="text-3xl font-bold text-white">
                  $0
                  <span className="text-lg font-normal">/month</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="text-gray-300">✓ 1GB storage</div>
                <div className="text-gray-300">✓ Public files</div>
                <div className="text-gray-300">✓ API access</div>
                <div className="text-gray-300">✓ 30-day expiry</div>
              </CardContent>
            </Card>

            <Card className="bg-gray-900 border-blue-600 border-2 relative">
              <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-blue-600">
                Most Popular
              </Badge>
              <CardHeader>
                <CardTitle className="text-white">Pro</CardTitle>
                <CardDescription className="text-gray-400">For growing teams</CardDescription>
                <div className="text-3xl font-bold text-white">
                  $0
                  <span className="text-lg font-normal">/month</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="text-gray-300">✓ 100GB storage</div>
                <div className="text-gray-300">✓ Private files</div>
                <div className="text-gray-300">✓ Custom expiry</div>
                <div className="text-gray-300">✓ Priority support</div>
              </CardContent>
            </Card>

            <Card className="bg-gray-900 border-gray-800">
              <CardHeader>
                <CardTitle className="text-white">Tres Commas</CardTitle>
                <CardDescription className="text-gray-400">For unicorn startups</CardDescription>
                <div className="text-3xl font-bold text-white">
                  $0
                  <span className="text-lg font-normal">/month</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="text-gray-300">✓ Unlimited storage</div>
                <div className="text-gray-300">✓ Team permissions</div>
                <div className="text-gray-300">✓ Custom domains</div>
                <div className="text-gray-300">✓ White-glove support</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 bg-gray-950">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="h-6 w-6 rounded bg-gradient-to-br from-blue-500 to-purple-600" />
              <span className="font-bold">Hulkastorus</span>
            </div>
            <div className="flex space-x-6 text-sm text-gray-400">
              <Link href="/privacy" className="hover:text-white transition-colors">
                Privacy
              </Link>
              <Link href="/terms" className="hover:text-white transition-colors">
                Terms
              </Link>
              <span>© 2025 Hulkastorus. All rights reserved.</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
