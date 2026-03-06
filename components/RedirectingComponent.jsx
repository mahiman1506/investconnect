"use client";

import { getRoleDisplayName } from "@/lib/redirect";

/**
 * Redirecting component to show user while redirecting to dashboard
 */
export default function RedirectingComponent({ role }) {
  const roleDisplayName = getRoleDisplayName(role);

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center">
      <div className="text-center space-y-6">
        {/* Spinner */}
        <div className="flex justify-center">
          <div className="w-16 h-16 border-4 border-slate-700 border-t-emerald-500 rounded-full animate-spin"></div>
        </div>

        {/* Text */}
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-white">Welcome! 👋</h2>
          <p className="text-slate-400">
            Redirecting to {roleDisplayName} Dashboard...
          </p>
        </div>

        {/* Progress dots */}
        <div className="flex justify-center gap-2">
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
          <div
            className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"
            style={{ animationDelay: "0.2s" }}
          ></div>
          <div
            className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"
            style={{ animationDelay: "0.4s" }}
          ></div>
        </div>
      </div>
    </div>
  );
}
