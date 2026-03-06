"use client";

import { auth, db } from "@/lib/firebase/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { EyeIcon, EyeOffIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  const handelLogin = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setLoading(true);

    // Validation
    if (!email || !password) {
      setErrorMsg("Please enter both email and password");
      setLoading(false);
      return;
    }

    try {
      // Authenticate user with Firebase
      const userCred = await signInWithEmailAndPassword(auth, email, password);
      const user = userCred.user;

      // Fetch user role from Firestore
      const userDoc = await getDoc(doc(db, "user", user.uid));
      const data = userDoc.exists() ? userDoc.data() : null;
      const role = data?.role ?? null;

      // Role-based dashboard redirect
      if (role === "admin") {
        router.push("/admin");
      } else if (role === "Investor") {
        router.push("/Investor");
      } else if (role === "Entrepreneur") {
        router.push("/Entrepreneur");
      } else if (role === "Banker") {
        router.push("/Banker");
      } else if (role === "BusinessAdvisor") {
        router.push("/BusinessAdvisor");
      } else {
        // If no role found, redirect to home
        setErrorMsg("User role not configured. Please contact support.");
        router.push("/");
      }
    } catch (error) {
      // Handle specific Firebase errors
      if (error.code === "auth/user-not-found") {
        setErrorMsg("Email not found. Please check and try again.");
      } else if (error.code === "auth/wrong-password") {
        setErrorMsg("Incorrect password. Please try again.");
      } else if (error.code === "auth/invalid-email") {
        setErrorMsg("Invalid email format.");
      } else if (error.code === "auth/user-disabled") {
        setErrorMsg("This account has been disabled.");
      } else {
        setErrorMsg(error.message || "Login failed. Please try again.");
      }
      console.error("Login error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="min-h-screen flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 bg-slate-900/70 border border-slate-800 rounded-3xl shadow-xl shadow-black/40 overflow-hidden backdrop-blur">
          {/* LEFT: Form */}
          <div className="p-8 sm:p-10 lg:p-12 flex flex-col justify-center">
            {/* Logo / Brand */}
            <div className="mb-8">
              <div className="flex items-center gap-2">
                <div className="h-9 w-9 rounded-2xl bg-emerald-500/10 border border-emerald-500/40 flex items-center justify-center">
                  <span className="text-emerald-400 font-semibold text-lg">
                    IC
                  </span>
                </div>
                <span className="font-semibold text-xl tracking-tight">
                  InvestConnect
                </span>
              </div>
              <p className="mt-2 text-sm text-slate-400">
                Sign in to track your portfolio, monitor markets, and stay ahead
                of the curve.
              </p>
            </div>

            {/* Heading */}
            <div className="mb-6">
              <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">
                Welcome back 👋
              </h1>
              <p className="mt-1 text-sm text-slate-400">
                Enter your details to access your InvestConnect dashboard.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handelLogin} className="space-y-5">
              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-slate-200 mb-1.5"
                >
                  Email address
                </label>
                <div className="relative">
                  <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-slate-500 text-sm">
                    @
                  </span>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl bg-slate-900/80 border border-slate-700 px-9 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/40 transition"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label
                    htmlFor="password"
                    className="block text-sm font-medium text-slate-200"
                  >
                    Password
                  </label>
                  <a
                    href="forgotpassword"
                    className="text-xs text-emerald-400 hover:text-emerald-300"
                  >
                    Forgot password?
                  </a>
                </div>

                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    required
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-xl bg-slate-900/80 border border-slate-700 px-3.5 py-2.5 pr-12 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/40 transition"
                  />

                  {/* Eye icon button */}
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-3 flex items-center text-slate-400 hover:text-slate-200"
                  >
                    {showPassword ? (
                      <EyeOffIcon size={20} strokeWidth={1.75} />
                    ) : (
                      <EyeIcon size={20} strokeWidth={1.75} />
                    )}
                  </button>
                </div>
              </div>

              {/* Remember me */}
              <div className="flex items-center justify-between text-sm">
                <label className="inline-flex items-center gap-2 text-slate-300">
                  <input
                    type="checkbox"
                    className="h-4 w-4 rounded border-slate-600 bg-slate-900 text-emerald-500 focus:ring-emerald-500/60"
                  />
                  <span>Remember me</span>
                </label>
              </div>

              {/* Error Alert */}
              {errorMsg && (
                <div className="bg-red-500/10 border border-red-500/30 text-red-400 rounded-lg p-3 text-sm flex items-start gap-3">
                  <span className="text-red-500 font-bold">⚠</span>
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 disabled:bg-slate-600 disabled:cursor-not-allowed px-4 py-2.5 text-sm font-medium text-slate-950 shadow-lg shadow-emerald-500/30 transition"
              >
                {loading ? (
                  <>
                    <span className="animate-spin">⚙️</span>
                    Signing in...
                  </>
                ) : (
                  "Sign in"
                )}
              </button>
            </form>

            {/* Divider */}
            <div className="my-6 flex items-center gap-3">
              <div className="h-px flex-1 bg-slate-800" />
              <span className="text-xs uppercase tracking-wide text-slate-500">
                or
              </span>
              <div className="h-px flex-1 bg-slate-800" />
            </div>

            {/* Social login (optional) */}
            <button
              type="button"
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900/60 px-4 py-2.5 text-sm font-medium text-slate-200 hover:bg-slate-800/80 transition"
            >
              <span className="text-xs">🔐</span>
              Continue with Google
            </button>

            {/* Sign up link */}
            <p className="mt-6 text-xs text-slate-500">
              Don’t have an account?{" "}
              <a
                href="signup"
                className="text-emerald-400 hover:text-emerald-300 font-medium"
              >
                Create an InvestConnect account
              </a>
            </p>
          </div>

          {/* RIGHT: Visual / Marketing Panel */}
          <div className="hidden lg:flex relative bg-linear-to-br from-emerald-500/20 via-slate-900 to-slate-950">
            <div className="absolute inset-0 opacity-40 mix-blend-screen">
              <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-emerald-500 blur-3xl" />
              <div className="absolute bottom-0 left-0 h-52 w-52 rounded-full bg-teal-400 blur-3xl" />
            </div>

            <div className="relative z-10 w-full h-full flex flex-col justify-between p-10">
              <div>
                <p className="inline-flex items-center gap-2 text-xs font-medium px-3 py-1 rounded-full bg-slate-900/60 border border-emerald-500/30 text-emerald-300">
                  ● Live markets
                  <span className="h-1 w-1 rounded-full bg-emerald-400" />
                  Updated in real time
                </p>
                <h2 className="mt-6 text-2xl font-semibold leading-tight">
                  Connect your capital
                  <br />
                  with smarter insights.
                </h2>
                <p className="mt-3 text-sm text-slate-300">
                  InvestConnect brings your portfolios, watchlists and market
                  intel into one powerful, intuitive dashboard.
                </p>
              </div>

              {/* Stats card */}
              <div className="mt-6">
                <div className="rounded-2xl bg-slate-900/80 border border-slate-700/80 px-4 py-3 shadow-lg shadow-black/40">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="text-[11px] uppercase tracking-wide text-slate-500">
                        Portfolio value
                      </p>
                      <p className="text-lg font-semibold">$184,920.45</p>
                    </div>
                    <span className="text-xs font-medium text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded-full">
                      +8.3% today
                    </span>
                  </div>
                  {/* Fake mini chart */}
                  <div className="flex items-end gap-1 h-16">
                    <div
                      className="flex-1 rounded-t-md bg-emerald-500/60"
                      style={{ height: "35%" }}
                    />
                    <div
                      className="flex-1 rounded-t-md bg-emerald-500/70"
                      style={{ height: "55%" }}
                    />
                    <div
                      className="flex-1 rounded-t-md bg-emerald-500/80"
                      style={{ height: "45%" }}
                    />
                    <div
                      className="flex-1 rounded-t-md bg-emerald-500/60"
                      style={{ height: "65%" }}
                    />
                    <div
                      className="flex-1 rounded-t-md bg-emerald-400/90"
                      style={{ height: "90%" }}
                    />
                    <div
                      className="flex-1 rounded-t-md bg-emerald-500/70"
                      style={{ height: "60%" }}
                    />
                  </div>
                  <div className="mt-3 flex justify-between text-[11px] text-slate-500">
                    <span>09:30</span>
                    <span>12:00</span>
                    <span>15:30</span>
                  </div>
                </div>

                <p className="mt-4 text-[11px] text-slate-500">
                  Secure. Encrypted. Built for long-term investors and active
                  traders alike.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
