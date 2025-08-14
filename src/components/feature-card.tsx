interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
}

export function FeatureCard({icon, title, description}: FeatureCardProps) {
  return (
    <div className="border rounded-lg p-6 bg-background hover:shadow-md transition-shadow">
      <div className="text-3xl mb-4">{icon}</div>
      <h3 className="font-semibold text-lg mb-3">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">{description}</p>
    </div>
  );
}
