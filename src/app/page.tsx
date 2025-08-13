import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { cn } from '@/lib/utils'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Top Navigation */}
      <nav className="sticky top-0 border-b bg-background/95 backdrop-blur">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold">Hulkastorus</span>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost">Docs</Button>
            <Button variant="ghost">Pricing</Button>
            <Button variant="outline">Login</Button>
            <Button>Get Beta</Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container py-24">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-5xl font-bold tracking-tight">
            Dev-Friendly Cloud Storage, Hulk-Strong.
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">
            Instant public URLs & frictionless CLI/Python uploads — minus the SDK bloat.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Button size="lg">Request an Invite</Button>
            <Button size="lg" variant="outline">
              Read the Docs
            </Button>
          </div>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="container py-12">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              title: 'One-Command Share',
              description: 'Ship files at Raptor speed; `hulk put` → link auto-copied & posted',
              icon: '⚡',
            },
            {
              title: 'Keyless Auth Flow',
              description: 'Works with GitHub SSO/cloud IAM; zero keys in CI',
              icon: '↻',
            },
            {
              title: 'ML-Asset Ready',
              description: 'Multipart uploads, content-addressed caching, integrity checks',
              icon: '📦',
            },
          ].map((feature) => (
            <Card key={feature.title}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">{feature.icon}</span>
                  {feature.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>{feature.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Code & Testimonial Section */}
      <section className="container py-12">
        <div className="grid gap-12 md:grid-cols-2">
          <div className="rounded-lg border p-6">
            <Tabs defaultValue="bash">
              <TabsList>
                <TabsTrigger value="bash">Bash</TabsTrigger>
                <TabsTrigger value="python">Python</TabsTrigger>
              </TabsList>
              <TabsContent value="bash" className="mt-4">
                <pre className="rounded bg-muted p-4 font-mono text-sm">
                  $ hulk put model.ckpt\nhttps://hulk.st/or.us/abc123
                </pre>
              </TabsContent>
              <TabsContent value="python" className="mt-4">
                <pre className="rounded bg-muted p-4 font-mono text-sm">
                  import hulk\nhulk.upload("model.ckpt")
                </pre>
              </TabsContent>
            </Tabs>
          </div>

          <div className="space-y-4 rounded-lg border p-6">
            <blockquote className="text-lg italic text-muted-foreground">
              “We swapped S3 presign dance for Hulkastorus in an afternoon. Links just work.”
            </blockquote>
            <p className="font-medium">— ML Infra Lead, VFX Co.</p>
            <Button className="w-full">Request Early Access</Button>
          </div>
        </div>
      </section>

      {/* Logo Carousel */}
      <section className="container py-12">
        <div className="flex gap-12 overflow-x-auto py-8">
          {['Hooli', 'Pied Piper', 'Enron', 'Theranos'].map((company) => (
            <div
              key={company}
              className="flex shrink-0 items-center text-2xl font-bold text-muted-foreground opacity-50"
            >
              {company}
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section className="container py-12">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              name: 'Free',
              price: '$0 (beta)',
              storage: '10 GB',
              bandwidth: '50 GB/mo',
              cta: 'Get Free',
            },
            {
              name: 'Pro',
              price: '$0 (beta)',
              storage: '1 TB',
              bandwidth: '1 TB/mo',
              cta: 'Join Waitlist',
            },
            {
              name: 'Tres Commas',
              price: '$0 (beta)',
              storage: 'Unlimited',
              bandwidth: 'Unlimited',
              cta: 'Contact Sales',
            },
          ].map((plan) => (
            <Card
              key={plan.name}
              className={cn(plan.name === 'Pro' && 'border-2 border-primary')}
            >
              <CardHeader>
                <CardTitle>{plan.name}</CardTitle>
                <CardDescription className="space-y-2">
                  <div className="text-2xl font-bold text-foreground">{plan.price}</div>
                  <div>Storage: {plan.storage}</div>
                  <div>Bandwidth: {plan.bandwidth}</div>
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full" variant={plan.name === 'Pro' ? 'default' : 'outline'}>
                  {plan.cta}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  )
}
