"use client";

import {useEffect} from "react";
import Link from "next/link";
import {signOut} from "next-auth/react";

export function LogoutPage() {
  useEffect(() => {
    // Automatically trigger logout when component mounts
    signOut({redirect: false});
  }, []);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-center">
        <div className="mb-4">
          <div className="w-16 h-16 bg-primary rounded-lg flex items-center justify-center mx-auto mb-4">
            <span className="text-primary-foreground font-bold text-2xl">🦖</span>
          </div>
          <h1 className="text-2xl font-bold mb-2">Logged Out</h1>
          <p className="text-muted-foreground mb-6">
            You have been successfully logged out of your account.
          </p>
        </div>

        <div className="space-y-3">
          <Link
            href="/login"
            className="block bg-primary text-primary-foreground px-6 py-3 rounded-lg hover:bg-primary/90 transition-colors"
          >
            Log In Again
          </Link>
          <Link href="/" className="block text-muted-foreground hover:text-foreground">
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
