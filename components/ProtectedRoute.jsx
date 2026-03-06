"use client";

import { useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { getDashboardPath } from "@/lib/redirect";
import { useRouter } from "next/navigation";

/**
 * Component to protect routes and ensure role-based access with email verification
 * Usage: Wrap your page with <ProtectedRoute> to ensure user is authenticated and verified
 */
export default function ProtectedRoute({ children }) {
  const { user, role, loading, emailVerified } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading) {
      if (!user) {
        // Redirect to login if not authenticated
        router.push("/login");
      } else if (!emailVerified) {
        // Redirect to email verification if not verified
        router.push("/verify-email");
      }
    }
  }, [user, emailVerified, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="text-center space-y-6">
          <div className="flex justify-center">
            <div className="w-16 h-16 border-4 border-slate-700 border-t-emerald-500 rounded-full animate-spin"></div>
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-white">Loading...</h2>
            <p className="text-slate-400">
              Please wait while we verify your access
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (!user || !emailVerified) {
    return null; // Will redirect
  }

  return <>{children}</>;
}

/**
 * Component to redirect unauthenticated users to login
 * Usage for pages that should redirect to dashboard if logged in
 */
export function RedirectIfAuthenticated({ children }) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) {
      // User is authenticated, redirect to home
      router.push("/");
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="text-center space-y-6">
          <div className="flex justify-center">
            <div className="w-16 h-16 border-4 border-slate-700 border-t-emerald-500 rounded-full animate-spin"></div>
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-white">Loading...</h2>
            <p className="text-slate-400">Please wait...</p>
          </div>
        </div>
      </div>
    );
  }

  if (user) {
    return null; // Will redirect to home
  }

  return <>{children}</>;
}
