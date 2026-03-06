"use client";

import React, { useEffect, useRef, useState } from "react";
import { Bell, Search, ChevronDown, Menu, LogOutIcon } from "lucide-react";
import { getUsers } from "@/lib/firebase/profile/read_server";
import { getAuth, signOut } from "firebase/auth";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext_Enhanced";

export default function EntrepreneurHeader({ onMenuClick }) {
  const [user, setUser] = useState([]);
  const [open, setOpen] = useState(false);
  const { emailVerified } = useAuth();

  const dropdownRef = useRef(null);
  const router = useRouter();

  useEffect(() => {
    const fetchUser = async () => {
      const data = await getUsers();
      console.log(data);
      setUser(data.user);
    };
    fetchUser();
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const auth = getAuth();
  const uid = auth.currentUser?.uid;

  const currentUser = user.find((u) => u.id === uid);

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

  const handleLogout = async () => {
    await signOut(auth);
    router.push("/login"); // or "/"
  };

  return (
    <header className="sticky top-0 z-30 h-16 bg-slate-900/80 backdrop-blur border-b border-slate-800">
      <div className="h-full px-4 md:px-6 flex items-center justify-between gap-4">
        {/* Left Section */}
        <div className="flex items-center gap-3">
          {/* Mobile menu */}
          <button
            onClick={onMenuClick}
            className="md:hidden h-9 w-9 flex items-center justify-center rounded-lg border border-slate-700 bg-slate-900 hover:bg-slate-800 transition"
          >
            <Menu className="h-4 w-4 text-slate-300" />
          </button>

          {/* Page title */}
          <div>
            <h1 className="text-sm md:text-base font-semibold text-white">
              Entrepreneur Dashboard
            </h1>
            <p className="text-[11px] text-slate-400">
              Manage your startup & fundraising
            </p>
          </div>
        </div>

        {/* Center Search (optional) */}
        <div className="hidden lg:flex flex-1 max-w-md">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search investors, advisors..."
              className="w-full rounded-xl bg-slate-800/70 border border-slate-700 pl-9 pr-3 py-2 text-sm text-slate-200 placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
            />
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-3">
          {/* Notifications */}
          <button className="relative h-9 w-9 flex items-center justify-center rounded-lg border border-slate-700 bg-slate-900 hover:bg-slate-800 transition">
            <Bell className="h-4 w-4 text-slate-300" />
            <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-emerald-500" />
          </button>

          {/* User / Startup */}
          <div className="relative items-center">
            <button
              onClick={() => setOpen((v) => !v)}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/70 px-2.5 md:px-3 py-1.5 hover:bg-slate-800/80 transition"
            >
              <div className="h-7 w-7 rounded-full bg-linear-to-br from-emerald-400 to-cyan-400 text-[11px] flex items-center justify-center font-semibold text-slate-900">
                {getInitials(currentUser?.name)}
              </div>

              <div className="hidden sm:flex flex-col items-start">
                <span className="text-[11px] font-medium text-slate-100">
                  {currentUser?.name || "No Name"}
                </span>
                <span
                  className={`text-[10px] font-medium ${
                    emailVerified ? "text-emerald-400" : "text-orange-400"
                  }`}
                >
                  {emailVerified ? "Verified" : "Not Verified"}
                </span>
              </div>

              <ChevronDown
                className={`hidden sm:block h-3.5 w-3.5 text-slate-400 transition ${
                  open ? "rotate-180" : ""
                }`}
              />
            </button>

            {open && (
              <div className="absolute top-full mt-2 w-50 rounded-xl border border-slate-800 bg-slate-900 shadow-xl z-50">
                <button
                  onClick={handleLogout}
                  className="flex w-full items-center gap-2 px-4 py-2 text-sm text-red-400 hover:bg-white hover:font-semibold rounded-xl"
                >
                  <LogOutIcon className="h-4 w-4" />
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
