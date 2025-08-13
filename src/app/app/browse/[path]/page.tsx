interface BrowsePageProps {
  params: Promise<{
    path: string;
  }>;
}

export default async function BrowsePage({params}: BrowsePageProps) {
  const {path} = await params;
  return (
    <div className="container mx-auto py-8">
      <h1 className="text-2xl font-bold">File Manager</h1>
      <p className="mt-4 text-muted-foreground">Browsing path: /{path}</p>
      <p className="mt-2 text-muted-foreground">
        File and directory browser will be implemented here.
      </p>
    </div>
  );
}
