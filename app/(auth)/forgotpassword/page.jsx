import React from "react";

export default function ForgotPasswordPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="min-h-screen flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-2 bg-slate-900/70 border border-slate-800 rounded-3xl shadow-xl shadow-black/40 overflow-hidden backdrop-blur">
          {/* LEFT: Forgot Password Form */}
          <div className="p-8 sm:p-10 lg:p-12 flex flex-col justify-center">
            {/* Logo */}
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
                Reset your password and regain access to your account.
              </p>
            </div>

            {/* Heading */}
            <div className="mb-6">
              <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">
                Forgot Password?
              </h1>
              <p className="mt-2 text-sm text-slate-400">
                Enter your registered email and we will send you a reset link.
              </p>
            </div>

            {/* Form */}
            <form className="space-y-5">
              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-slate-200 mb-1.5">
                  Registered email
                </label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="w-full rounded-xl bg-slate-900/80 border border-slate-700 px-4 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/40 transition"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full rounded-xl bg-emerald-500 hover:bg-emerald-600 px-4 py-2.5 text-sm font-medium text-slate-950 shadow-lg shadow-emerald-500/30 transition"
              >
                Send Reset Link
              </button>
            </form>

            {/* Back to login */}
            <p className="mt-6 text-xs text-slate-500">
              Remembered your password?{" "}
              <a
                href="/login"
                className="text-emerald-400 hover:text-emerald-300 font-medium"
              >
                Go back to Login
              </a>
            </p>
          </div>

          {/* RIGHT PANEL — Visual block*/}
          <div className="hidden lg:flex relative bg-linear-to-br from-emerald-500/20 via-slate-900 to-slate-950">
            <div className="absolute inset-0 opacity-40 mix-blend-screen">
              <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-emerald-500 blur-3xl" />
              <div className="absolute bottom-0 left-0 h-52 w-52 rounded-full bg-teal-400 blur-3xl" />
            </div>

            <div className="relative z-10 w-full h-full flex flex-col justify-center p-10">
              <h2 className="text-2xl font-semibold leading-tight">
                Secure Password Recovery
              </h2>
              <p className="mt-3 text-sm text-slate-300">
                We take your security seriously. Reset links expire quickly to
                keep your account safe.
              </p>

              {/* Mini Info Card */}
              <div className="mt-8 rounded-2xl bg-slate-900/80 border border-slate-700/80 px-5 py-4 shadow-lg shadow-black/40">
                <p className="text-sm text-slate-300">
                  🔒 Reset requests are logged
                  <br />
                  ⏳ Links expire in 10 minutes
                  <br />
                  🛡️ Multi-factor authentication supported
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
