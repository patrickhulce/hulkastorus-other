import Link from "next/link";

interface VerifyEmailPageProps {
  searchParams: {
    token?: string;
  };
}

export default function VerifyEmailPage({searchParams}: VerifyEmailPageProps) {
  const token = searchParams.token;

  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-primary rounded-lg flex items-center justify-center mx-auto mb-4">
            <span className="text-primary-foreground font-bold text-2xl">🦖</span>
          </div>
          <h1 className="text-2xl font-bold mb-2">Email Verification</h1>
          <p className="text-muted-foreground">
            {token ? "Verifying your email address..." : "Invalid verification link."}
          </p>
        </div>

        {token ? (
          <div className="bg-card border rounded-lg p-8 text-center">
            <div className="text-4xl mb-4">✅</div>
            <h2 className="text-lg font-semibold mb-2">Email Verified!</h2>
            <p className="text-muted-foreground mb-6">
              Your email address has been successfully verified. You can now access all features of
              Hulkastorus.
            </p>
            <Link
              href="/app/dashboard"
              className="bg-primary text-primary-foreground px-6 py-3 rounded-lg hover:bg-primary/90 transition-colors"
            >
              Go to Dashboard
            </Link>
          </div>
        ) : (
          <div className="bg-card border rounded-lg p-8 text-center">
            <div className="text-4xl mb-4">❌</div>
            <h2 className="text-lg font-semibold mb-2">Invalid Token</h2>
            <p className="text-muted-foreground mb-6">
              The verification link is invalid or has expired. Please request a new verification
              email.
            </p>
            <Link
              href="/login"
              className="bg-primary text-primary-foreground px-6 py-3 rounded-lg hover:bg-primary/90 transition-colors"
            >
              Back to Login
            </Link>
          </div>
        )}

        <div className="mt-8 text-center">
          <Link href="/" className="text-sm text-muted-foreground hover:text-foreground">
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
