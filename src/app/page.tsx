import {TopNavbar} from "@/components/top-navbar";
import {Button} from "@/components/ui/button";
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card";
import {Tabs, TabsContent, TabsList, TabsTrigger} from "@/components/ui/tabs";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <TopNavbar />

      {/* Hero Section */}
      <section className="py-20 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold mb-6">
            Dev-Friendly Cloud
            <br />
            Storage, Hulk-Strong.
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Instant public URLs & frictionless CLI / Python uploads — minus the SDK bloat.
          </p>
          <div className="flex gap-4 justify-center">
            <Button size="lg" className="bg-green-600 hover:bg-green-700">
              Request an Invite
            </Button>
            <Button size="lg" variant="outline">
              Read the Docs
            </Button>
          </div>
          <div className="mt-12 text-6xl">🦖</div>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">⚡ One-Command Share</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Ship files at Raptor speed; `hulk put ★` → link auto-copied & posted to Slack
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">↻ Keyless Auth Flow</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Works with GitHub SSO / cloud IAM; zero keys in CI
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">📦 ML-Asset Ready</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Multipart, resumable uploads; content-addressed caching; MD5 + SHA-256 integrity
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Code Snippet & Testimonial */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <Tabs defaultValue="bash" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="bash">Bash</TabsTrigger>
                <TabsTrigger value="python">Python</TabsTrigger>
              </TabsList>
              <TabsContent value="bash" className="mt-4">
                <div className="bg-black text-green-400 p-4 rounded-lg font-mono text-sm">
                  <div>$ hulk put model.ckpt</div>
                  <div className="text-blue-400">https://hulk.st/or.us/abc123</div>
                  <div className="text-gray-400">— copied to clipboard ✅</div>
                </div>
              </TabsContent>
              <TabsContent value="python" className="mt-4">
                <div className="bg-black text-green-400 p-4 rounded-lg font-mono text-sm">
                  <div>import hulkastorus</div>
                  <div>url = hulkastorus.put("model.ckpt")</div>
                  <div className="text-blue-400">https://hulk.st/or.us/abc123</div>
                </div>
              </TabsContent>
            </Tabs>
          </div>

          <Card>
            <CardContent className="p-6">
              <blockquote className="text-lg italic mb-4">
                &ldquo;We swapped S3 presign dance for Hulkastorus in an afternoon. Links just
                work.&rdquo;
              </blockquote>
              <cite className="text-sm text-gray-600">— ML Infra Lead, VFX Co.</cite>
              <div className="mt-4">
                <Button className="bg-green-600 hover:bg-green-700">Request Early Access</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Logo Carousel */}
      <section className="py-12 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center items-center space-x-8 text-gray-400 text-lg font-semibold">
            <span>Hooli</span>
            <span>◈</span>
            <span>Pied Piper</span>
            <span>◈</span>
            <span>Enron</span>
            <span>◈</span>
            <span>Theranos</span>
            <span>◈</span>
            <span>...</span>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-16 px-4" id="pricing">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Pricing</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <CardTitle>Free</CardTitle>
                <div className="text-3xl font-bold">$0</div>
                <CardDescription>(beta)</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <div>Storage cap: 10 GB</div>
                <div>Bandwidth: 50 GB/mo</div>
                <div>Support: Community</div>
                <Button className="w-full mt-4 bg-green-600 hover:bg-green-700">Get Free</Button>
              </CardContent>
            </Card>

            <Card className="border-green-500 border-2">
              <CardHeader>
                <CardTitle>Pro</CardTitle>
                <div className="text-3xl font-bold">$0</div>
                <CardDescription>(beta)</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <div>Storage cap: 1 TB</div>
                <div>Bandwidth: 1 TB/mo</div>
                <div>Support: 24 h SLA</div>
                <Button className="w-full mt-4 bg-green-600 hover:bg-green-700">
                  Join Waitlist
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Tres Commas</CardTitle>
                <div className="text-3xl font-bold">$0</div>
                <CardDescription>(beta)</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <div>Storage cap: Unlimited</div>
                <div>Bandwidth: Unlimited</div>
                <div>Support: Dedicated TAM</div>
                <Button className="w-full mt-4" variant="outline">
                  Contact Sales
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t bg-gray-50">
        <div className="max-w-6xl mx-auto text-center text-sm text-gray-600">
          © 2025 Hulkastorus • Privacy • Terms • Twitter
        </div>
      </footer>
    </div>
  );
}
