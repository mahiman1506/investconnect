"use client";

import React from "react";
import {
  Menu,
  Search,
  Bell,
  Plus,
  ChevronDown,
  SunMedium,
  MoonStar,
} from "lucide-react";
import { useState } from "react";
import { useEffect } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/lib/firebase/firebase";
import { getAuth, onAuthStateChanged } from "firebase/auth";

export default function AdminHeader({
  title = "Dashboard",
  subtitle = "Overview of InvestConnect platform metrics",
  onMobileMenuClick,
  darkMode = true,
  onToggleTheme,
}) {
  const [user, setUser] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const auth = getAuth();

    // Listener for login/logout state
    const unsubscribe = onAuthStateChanged(auth, async (authUser) => {
      if (authUser) {
        try {
          // Fetch Firestore user document
          const ref = doc(db, "users", authUser.uid);
          const snap = await getDoc(ref);

          if (snap.exists()) {
            const fsUser = snap.data();

            setUser({
              uid: authUser.uid,
              email: authUser.email,
              name: fsUser.name || authUser.displayName || "No Name",
              role: fsUser.role || "user",
              createdAt: fsUser.createdAt || null,
              photoURL: authUser.photoURL || null,
            });
          } else {
            // If Firestore doc does NOT exist — fallback to auth only
            setUser({
              uid: authUser.uid,
              email: authUser.email,
              name: authUser.displayName || "No Name",
              role: "user",
              createdAt: null,
              photoURL: authUser.photoURL || null,
            });
          }
        } catch (error) {
          console.error("Error fetching user:", error);
          setUser(null);
        }
      } else {
        // User logged out
        setUser(null);
      }

      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const initials = user?.name
    ?.split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();

  return (
    <header className="sticky top-0 z-30 border-b border-slate-800 bg-slate-950/80 backdrop-blur">
      <div className="flex items-center justify-between px-3 md:px-6 h-16 gap-3">
        {/* Left: Menu (mobile) + Title */}
        <div className="flex items-center gap-3 min-w-0">
          {/* Mobile menu button */}
          <button
            className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/70 hover:bg-slate-800/80"
            onClick={onMobileMenuClick}
          >
            <Menu className="h-4 w-4 text-slate-200" />
          </button>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h1 className="text-sm md:text-base font-semibold text-slate-100 truncate">
                {title}
              </h1>
              <span className="hidden md:inline-flex items-center rounded-full bg-emerald-500/10 border border-emerald-500/40 text-[11px] px-2 py-0.5 text-emerald-300">
                Admin
              </span>
            </div>
            {subtitle && (
              <p className="hidden md:block text-xs text-slate-400 truncate">
                {subtitle}
              </p>
            )}
          </div>
        </div>

        {/* Center: Search (hidden on very small) */}
        <div className="hidden sm:flex flex-1 max-w-md mx-3">
          <div className="relative w-full">
            <Search className="h-4 w-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search users, deals, transactions..."
              className="w-full bg-slate-900/70 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs md:text-sm
                         placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
            />
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2 md:gap-3">
          {/* Quick action button */}
          <button className="hidden sm:inline-flex items-center gap-2 rounded-xl bg-emerald-500/90 hover:bg-emerald-400 text-slate-950 text-xs md:text-sm font-medium px-3 py-2 shadow-lg shadow-emerald-500/25">
            <Plus className="h-4 w-4" />
            <span>Create Deal</span>
          </button>

          {/* Theme toggle */}
          <button
            onClick={onToggleTheme}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/70 hover:bg-slate-800/80"
          >
            {darkMode ? (
              <SunMedium className="h-4 w-4 text-slate-200" />
            ) : (
              <MoonStar className="h-4 w-4 text-slate-200" />
            )}
          </button>

          {/* Notifications */}
          <button className="relative inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/70 hover:bg-slate-800/80">
            <Bell className="h-4 w-4 text-slate-200" />
            <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-emerald-500 text-[10px] text-slate-950 flex items-center justify-center font-semibold">
              3
            </span>
          </button>

          {/* User profile */}
          <button className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/70 px-2.5 md:px-3 py-1.5 hover:bg-slate-800/80">
            {/* Avatar Circle */}
            <div className="h-7 w-7 rounded-full bg-linear-to-br from-emerald-500 to-cyan-500 text-[11px] flex items-center justify-center font-semibold text-slate-950">
              {initials || "NA"}
            </div>

            {/* User name + email */}
            <div className="hidden sm:flex flex-col items-start">
              <span className="text-[11px] font-medium text-slate-100">
                {user?.name || "User"}
              </span>

              <span className="text-[10px] text-slate-400">{user?.email}</span>
            </div>

            <ChevronDown className="hidden sm:block h-3.5 w-3.5 text-slate-400" />
          </button>
        </div>
      </div>
    </header>
  );
}
