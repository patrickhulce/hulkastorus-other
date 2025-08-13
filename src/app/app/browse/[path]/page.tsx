interface BrowsePageProps {
  params: {
    path: string;
  };
}

export default function BrowsePage({params}: BrowsePageProps) {
  return (
    <div className="container mx-auto py-8">
      <h1 className="text-2xl font-bold">File Manager</h1>
      <p className="mt-4 text-muted-foreground">Browsing path: /{params.path}</p>
      <p className="mt-2 text-muted-foreground">
        File and directory browser will be implemented here.
      </p>
    </div>
  );
}
