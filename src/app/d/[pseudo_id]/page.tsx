import Link from "next/link";

interface PublicDownloadPageProps {
  params: {
    pseudo_id: string;
  };
  searchParams: {
    token?: string;
  };
}

export default function PublicDownloadPage({params, searchParams}: PublicDownloadPageProps) {
  const {pseudo_id} = params;
  const {token} = searchParams;

  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-primary rounded-lg flex items-center justify-center mx-auto mb-4">
            <span className="text-primary-foreground font-bold text-2xl">🦖</span>
          </div>
          <h1 className="text-2xl font-bold mb-2">File Download</h1>
          <p className="text-muted-foreground">Preparing your file for download...</p>
        </div>

        <div className="bg-card border rounded-lg p-8 text-center">
          <div className="text-4xl mb-4">📄</div>
          <h2 className="text-lg font-semibold mb-2">File Ready</h2>
          <p className="text-muted-foreground mb-4">
            Your file is ready to download. Click the button below to start the download.
          </p>

          <div className="space-y-4">
            <button className="w-full bg-primary text-primary-foreground px-6 py-3 rounded-lg hover:bg-primary/90 transition-colors">
              📥 Download File
            </button>

            <div className="text-sm text-muted-foreground">
              <p>File ID: {pseudo_id}</p>
              {token && <p>Token: {token.substring(0, 8)}...</p>}
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <Link href="/" className="text-sm text-muted-foreground hover:text-foreground">
            ← Back to Hulkastorus
          </Link>
        </div>
      </div>
    </div>
  );
}
