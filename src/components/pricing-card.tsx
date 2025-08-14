import Link from "next/link";
import {Button} from "@/components/ui/button";

interface PricingFeature {
  text: string;
}

interface PricingCardProps {
  name: string;
  price: string;
  priceSubtext: string;
  features: PricingFeature[];
  ctaText: string;
  ctaHref: string;
  highlighted?: boolean;
  external?: boolean;
}

export function PricingCard({
  name,
  price,
  priceSubtext,
  features,
  ctaText,
  ctaHref,
  highlighted = false,
  external = false,
}: PricingCardProps) {
  const CardContent = (
    <div
      className={`border rounded-lg p-6 h-full flex flex-col ${highlighted ? "border-primary bg-primary/5" : "bg-background"}`}
    >
      <h3 className="font-semibold text-lg mb-2">{name}</h3>
      <div className="mb-6">
        <span className="text-3xl font-bold">{price}</span>
        <span className="text-sm text-muted-foreground ml-2">{priceSubtext}</span>
      </div>
      <ul className="space-y-3 text-sm mb-6 flex-grow">
        {features.map((feature, index) => (
          <li key={index} className="text-muted-foreground">
            {feature.text}
          </li>
        ))}
      </ul>
      {external ? (
        <a href={ctaHref} className="block w-full">
          <Button variant={highlighted ? "default" : "outline"} className="w-full">
            {ctaText}
          </Button>
        </a>
      ) : (
        <Link href={ctaHref} className="block w-full">
          <Button variant={highlighted ? "default" : "outline"} className="w-full">
            {ctaText}
          </Button>
        </Link>
      )}
    </div>
  );

  return CardContent;
}
