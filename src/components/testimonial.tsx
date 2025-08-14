interface TestimonialProps {
  quote: string;
  author: string;
  role: string;
  company: string;
  ctaText?: string;
  ctaHref?: string;
}

export function Testimonial({quote, author, role, company, ctaText, ctaHref}: TestimonialProps) {
  return (
    <div className="border rounded-lg p-6 bg-background">
      <blockquote className="text-lg mb-4 text-muted-foreground">&ldquo;{quote}&rdquo;</blockquote>
      <div className="flex items-center justify-between">
        <div>
          <cite className="not-italic font-semibold text-foreground">{author}</cite>
          <div className="text-sm text-muted-foreground">
            {role}, {company}
          </div>
        </div>
        {ctaText && ctaHref && (
          <a href={ctaHref} className="text-primary hover:text-primary/80 font-medium text-sm">
            {ctaText}
          </a>
        )}
      </div>
    </div>
  );
}
