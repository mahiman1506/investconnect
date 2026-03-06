"use client";

import Link from "next/link";
import { useState } from "react";

import { signOut } from "firebase/auth";
import { useAuth } from "@/context/AuthContext";
import { auth } from "@/lib/firebase/firebase";

export default function HeaderNav() {
  const [open, setOpen] = useState(false);
  const { user, loading, role } = useAuth();

  const getInitials = (name = "") => {
    if (!name) return "NA";

    return name
      .trim()
      .split(" ")
      .filter(Boolean)
      .slice(0, 2) // first two words only
      .map((word) => word[0].toUpperCase())
      .join("");
  };

  return (
    <header className="bg-slate-950 text-white relative">
      {/* Glow Background */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(37,99,235,0.35),transparent_60%),radial-gradient(circle_at_bottom,rgba(16,185,129,0.25),transparent_60%)] opacity-70"></div>

      <nav className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="h-9 w-9 flex items-center justify-center bg-linear-to-br from-blue-500 to-emerald-400 rounded-xl shadow-lg shadow-blue-500/40">
            <span className="font-bold text-lg">IC</span>
          </div>
          <span className="text-xl text-[#D4AF37] font-bold tracking-tight">
            InvestConnect
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-100/80">
          <Link href="#how-it-works" className="hover:text-[#F0D675]">
            How it works
          </Link>
          <Link href="#investors" className="hover:text-[#F0D675]">
            Investors
          </Link>
          <Link href="#entrepreneurs" className="hover:text-[#F0D675]">
            Entrepreneurs
          </Link>
          <Link href="#pricing" className="hover:text-[#F0D675]">
            Pricing
          </Link>

          {/* Admin nav item – visible only for admin */}
          {!loading && user && role === "admin" && (
            <Link
              href="/admin"
              className="px-4 py-2 rounded-full text-slate-100 font-semibold text-sm shadow hover:brightness-110 hover:text-[#F0D675]"
            >
              Admin
            </Link>
          )}
          {!loading && user && role === "Entrepreneur" && (
            <Link
              href="/Entrepreneur"
              className="px-4 py-2 rounded-full text-slate-100 font-semibold text-sm shadow hover:brightness-110 hover:text-[#F0D675]"
            >
              Entrepreneur
            </Link>
          )}
          {!loading && user && role === "Banker" && (
            <Link
              href="/Banker"
              className="px-4 py-2 rounded-full text-slate-100 font-semibold text-sm shadow hover:brightness-110 hover:text-[#F0D675]"
            >
              Banker
            </Link>
          )}
          {!loading && user && role === "Investor" && (
            <Link
              href="/Investor"
              className="px-4 py-2 rounded-full text-slate-100 font-semibold text-sm shadow hover:brightness-110 hover:text-[#F0D675]"
            >
              Investor
            </Link>
          )}
          {!loading && user && role === "Business Advisor" && (
            <Link
              href="/BusinessAdvisor"
              className="px-4 py-2 rounded-full text-slate-100 font-semibold text-sm shadow hover:brightness-110 hover:text-[#F0D675]"
            >
              Business Advisor
            </Link>
          )}
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-3">
          {!loading && !user && (
            <>
              <Link
                href="/login"
                className="px-4 py-2 rounded-full border border-slate-600 text-sm hover:bg-white hover:text-black"
              >
                Log in
              </Link>

              <Link
                href="/signup"
                className="px-5 py-2 rounded-full bg-linear-to-r from-blue-500 to-emerald-400 text-slate-950 font-semibold text-sm shadow-lg shadow-blue-500/40 hover:brightness-110"
              >
                Get Started
              </Link>
            </>
          )}

          {!loading && user && (
            <div className="flex items-center gap-4">
              {/* Avatar */}
              <div className="h-8 w-8 rounded-full bg-linear-to-br from-emerald-400 to-cyan-400 text-[12px] font-bold flex items-center justify-center text-slate-900">
                {getInitials(user?.displayName || user?.email)}
              </div>

              {/* Name + Email */}
              <div className="hidden sm:flex flex-col leading-tight">
                <span className="text-sm font-semibold text-slate-100">
                  Hello, {user?.displayName || "User"}
                </span>
                <span className="text-[11px] text-slate-400">
                  {user?.email || "No email"}
                </span>
              </div>

              {/* Logout */}
              <button
                onClick={() => signOut(auth)}
                className="ml-2 px-4 py-1.5 rounded-full border border-red-500/40 text-red-400 text-xs
               hover:bg-red-500 hover:text-white transition font-medium"
              >
                Logout
              </button>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          aria-label="Toggle Navigation"
          className="md:hidden flex items-center justify-center h-10 w-10 rounded-full border border-slate-700/70"
        >
          <span className="block w-5 h-0.5 bg-white rounded-full mb-1"></span>
          <span className="block w-5 h-0.5 bg-white rounded-full"></span>
        </button>
      </nav>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden absolute left-0 right-0 top-16 mx-4 rounded-2xl bg-slate-900/95 p-5 border border-slate-700/70 shadow-xl z-20">
          <div className="flex flex-col gap-4 text-sm font-medium text-slate-100/90">
            <Link href="#how-it-works" onClick={() => setOpen(false)}>
              How it works
            </Link>
            <Link href="#investors" onClick={() => setOpen(false)}>
              Investors
            </Link>
            <Link href="#entrepreneurs" onClick={() => setOpen(false)}>
              Entrepreneurs
            </Link>
            <Link href="#pricing" onClick={() => setOpen(false)}>
              Pricing
            </Link>

            {/* Mobile Admin link */}
            {!loading && user && role === "admin" && (
              <Link
                href="/admin"
                onClick={() => setOpen(false)}
                className="w-full text-center px-4 py-2 rounded-full bg-yellow-400 text-slate-900 font-semibold text-sm"
              >
                Admin
              </Link>
            )}
          </div>

          <div className="flex flex-col gap-3 mt-5">
            {!loading && !user && (
              <>
                <Link
                  href="/login"
                  className="w-full text-center px-4 py-2 rounded-full border border-slate-600 text-sm text-slate-100"
                  onClick={() => setOpen(false)}
                >
                  Log in
                </Link>

                <Link
                  href="/signup"
                  className="w-full text-center px-4 py-2 rounded-full bg-linear-to-r from-blue-500 to-emerald-400 text-slate-950 font-semibold text-sm"
                  onClick={() => setOpen(false)}
                >
                  Get Started
                </Link>
              </>
            )}

            {!loading && user && (
              <>
                <p className="text-center text-slate-300">
                  Hello,{" "}
                  <span className="font-semibold">
                    {user.displayName || user.email}
                  </span>
                </p>

                <button
                  onClick={() => {
                    signOut(auth);
                    setOpen(false);
                  }}
                  className="w-full px-4 py-2 rounded-full bg-red-500/20 border border-red-500 text-red-300 text-sm"
                >
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
