import Link from "next/link";
import {Navbar} from "@/components/navbar";
import {TabbedCodeBlock} from "@/components/tabbed-code-block";
import {Testimonial} from "@/components/testimonial";
import {LogoCarousel} from "@/components/logo-carousel";
import {FeatureCard} from "@/components/feature-card";
import {PricingCard} from "@/components/pricing-card";

export default function Home() {
  const codeExamples = [
    {
      language: "Bash",
      code: "$ hulk put model.ckpt",
      output: "https://hulk.st/or.us/abc123\n— copied to clipboard ✅",
    },
    {
      language: "Python",
      code: "import hulk\n\nurl = hulk.upload('model.ckpt')\nprint(url)",
      output: "https://hulk.st/or.us/abc123",
    },
  ];

  const features = [
    {
      icon: "⚡",
      title: "One-Command Share",
      description: "Ship files at Raptor speed; `hulk put` → link auto-copied & posted to Slack",
    },
    {
      icon: "↻",
      title: "Keyless Auth Flow",
      description: "Works with GitHub SSO / cloud IAM; zero keys in CI",
    },
    {
      icon: "📦",
      title: "ML-Asset Ready",
      description:
        "Multipart, resumable uploads; content-addressed caching; MD5 + SHA-256 integrity",
    },
  ];

  const pricingPlans = [
    {
      name: "Free",
      price: "$0",
      priceSubtext: "(beta)",
      features: [
        {text: "10 GB storage"},
        {text: "50 GB/mo bandwidth"},
        {text: "Community support"},
      ],
      ctaText: "Get Free",
      ctaHref: "/register",
      highlighted: false,
    },
    {
      name: "Pro",
      price: "$0",
      priceSubtext: "(beta)",
      features: [{text: "1 TB storage"}, {text: "1 TB/mo bandwidth"}, {text: "24h SLA support"}],
      ctaText: "Join Waitlist",
      ctaHref: "/register",
      highlighted: true,
    },
    {
      name: "Tres Commas",
      price: "$0",
      priceSubtext: "(beta)",
      features: [
        {text: "Unlimited storage"},
        {text: "Unlimited bandwidth"},
        {text: "Dedicated TAM"},
      ],
      ctaText: "Contact Sales",
      ctaHref: "#",
      highlighted: false,
      external: true,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <main className="container mx-auto px-4 py-16">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h1 className="text-6xl font-bold mb-6 leading-tight">
            Dev-Friendly Cloud Storage, <span className="text-primary">Hulk-Strong.</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
            Instant public URLs & frictionless CLI / Python uploads — minus the SDK bloat.
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/register"
              className="bg-primary text-primary-foreground px-8 py-4 rounded-lg hover:bg-primary/90 transition-colors font-medium text-lg"
            >
              Request an Invite
            </Link>
            <Link
              href="/docs"
              className="border border-input bg-background px-8 py-4 rounded-lg hover:bg-accent transition-colors font-medium text-lg"
            >
              Read the Docs
            </Link>
          </div>
        </div>

        {/* Hulk-dino illustration placeholder */}
        <div className="text-center mb-16">
          <div className="w-32 h-32 mx-auto bg-muted rounded-full flex items-center justify-center">
            <span className="text-6xl">🦖</span>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>

        {/* Code Snippet and Testimonial */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div>
            <h3 className="text-lg font-semibold mb-4">Try it now</h3>
            <TabbedCodeBlock examples={codeExamples} />
          </div>
          <div>
            <Testimonial
              quote="We swapped S3 presign dance for Hulkastorus in an afternoon. Links just work."
              author="ML Infra Lead"
              role="ML Infra Lead"
              company="VFX Co."
              ctaText="Request Early Access"
              ctaHref="/register"
            />
          </div>
        </div>

        {/* Logo Carousel */}
        <div className="mb-16">
          <h3 className="text-lg font-semibold mb-4 text-center">Trusted by teams at</h3>
          <LogoCarousel />
        </div>

        {/* Pricing Section */}
        <div id="pricing" className="mb-16">
          <h2 className="text-4xl font-bold text-center mb-12">Pricing</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <PricingCard
                key={index}
                name={plan.name}
                price={plan.price}
                priceSubtext={plan.priceSubtext}
                features={plan.features}
                ctaText={plan.ctaText}
                ctaHref={plan.ctaHref}
                highlighted={plan.highlighted}
                external={plan.external}
              />
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t bg-muted/30">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center text-muted-foreground">
            <p>© 2025 Hulkastorus • Privacy • Terms • Twitter</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
