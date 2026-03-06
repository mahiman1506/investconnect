"use client";

import { MailCheck, RefreshCcw } from "lucide-react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { auth, db } from "@/lib/firebase/firebase";
import { sendEmailVerification, reload } from "firebase/auth";
import { doc, getDoc, updateDoc } from "firebase/firestore";

export default function VerifyEmailPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [resent, setResent] = useState(false);
  const [checkingVerification, setCheckingVerification] = useState(false);
  const [userRole, setUserRole] = useState("");
  const router = useRouter();

  // Check email verification status
  const checkEmailVerified = async () => {
    try {
      const user = auth.currentUser;
      if (!user) return;

      // Reload user to get latest email verification status
      await reload(user);

      if (user.emailVerified) {
        // Update Firestore to mark email as verified
        try {
          const userDocRef = doc(db, "user", user.uid);
          const userSnap = await getDoc(userDocRef);
          if (userSnap.exists()) {
            setUserRole(userSnap.data().role);
            // Update emailVerified field to true in Firestore
            await updateDoc(userDocRef, {
              emailVerified: true,
            });
          }
        } catch (error) {
          console.error("Error updating email verification status:", error);
        }

        // Redirect to dashboard after a brief delay
        setTimeout(() => {
          const getDashboardPath = (role) => {
            const dashboardMap = {
              Investor: "/Investor",
              Entrepreneur: "/Entrepreneur",
              Banker: "/Banker",
              BusinessAdvisor: "/BusinessAdvisor",
              admin: "/admin",
            };
            return dashboardMap[role] || "/";
          };
          router.push(getDashboardPath(userRole));
        }, 1500);
        return true;
      }
    } catch (error) {
      console.error("Error checking verification:", error);
    }
    return false;
  };

  useEffect(() => {
    const user = auth.currentUser;
    if (!user) {
      router.push("/login");
      return;
    }

    setEmail(user.email || "");

    // If already verified, redirect immediately
    if (user.emailVerified) {
      checkEmailVerified();
      return;
    }

    // Poll for email verification every 3 seconds
    const interval = setInterval(() => {
      checkEmailVerified();
    }, 3000);

    return () => clearInterval(interval);
  }, [router]);

  const handleResend = async () => {
    try {
      setLoading(true);
      setResent(false);
      await sendEmailVerification(auth.currentUser);
      setResent(true);
      setTimeout(() => setResent(false), 3000);
    } catch (err) {
      console.error("Resend error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="min-h-screen flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-3xl bg-slate-900/70 border border-slate-800 rounded-3xl shadow-xl shadow-black/40 backdrop-blur overflow-hidden">
          <div className="p-8 sm:p-10 lg:p-12 text-center flex flex-col items-center">
            {/* Brand */}
            <div className="mb-8">
              <div className="flex items-center justify-center gap-2">
                <div className="h-9 w-9 rounded-2xl bg-emerald-500/10 border border-emerald-500/40 flex items-center justify-center">
                  <span className="text-emerald-400 font-semibold text-lg">
                    IC
                  </span>
                </div>
                <span className="font-semibold text-xl tracking-tight">
                  InvestConnect
                </span>
              </div>
            </div>

            {/* Icon */}
            <div className="mb-6 flex items-center justify-center w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/30">
              <MailCheck className="w-8 h-8 text-emerald-400" />
            </div>

            {/* Heading */}
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">
              Verify your email address
            </h1>

            <p className="mt-2 text-sm text-slate-400 max-w-md">
              We’ve sent a verification link to the email address below. Please
              check your inbox and confirm to continue.
            </p>

            {/* Email */}
            <p className="mt-4 text-sm font-medium text-emerald-400 break-all">
              {email}
            </p>

            {/* Auto-verification status */}
            <p className="mt-4 text-xs text-slate-500 max-w-sm">
              We'll automatically redirect you once your email is verified. You
              can also manually check below.
            </p>

            {/* Actions */}
            <div className="mt-8 w-full max-w-sm space-y-4">
              <button
                onClick={handleResend}
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 disabled:opacity-60 px-4 py-2.5 text-sm font-medium text-slate-950 shadow-lg shadow-emerald-500/30 transition"
              >
                <RefreshCcw className="w-4 h-4" />
                {loading ? "Sending..." : "Resend verification email"}
              </button>

              {resent && (
                <p className="text-xs text-emerald-400">
                  ✓ Verification email sent successfully. Check your inbox!
                </p>
              )}

              <button
                onClick={async () => {
                  setCheckingVerification(true);
                  const verified = await checkEmailVerified();
                  if (!verified) {
                    setCheckingVerification(false);
                  }
                }}
                disabled={checkingVerification}
                className="w-full text-xs text-slate-400 hover:text-slate-200 transition"
              >
                {checkingVerification
                  ? "Checking..."
                  : "Check verification status"}
              </button>

              <button
                onClick={() => router.push("/login")}
                className="w-full text-xs text-slate-500 hover:text-slate-300 transition"
              >
                Back to login
              </button>
            </div>

            {/* Footer */}
            <p className="mt-10 text-[11px] text-slate-500">
              Secure authentication powered by InvestConnect.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
