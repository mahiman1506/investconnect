"use client";

import React, { useEffect, useRef, useState } from "react";
import { Bell, Search, ChevronDown, Menu, LogOutIcon } from "lucide-react";

import { getAuth, signOut } from "firebase/auth";
import { useRouter } from "next/navigation";
import { getUsers } from "../../../lib/firebase/profile/read_server";

export default function AdvisorHeader({ onMenuClick }) {
  const [users, setUsers] = useState([]);
  const [open, setOpen] = useState(false);

  const dropdownRef = useRef(null);
  const router = useRouter();

  useEffect(() => {
    const fetchUser = async () => {
      const data = await getUsers();
      setUsers(data.user);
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
  const currentUser = users.find((u) => u.id === uid);

  const getInitials = (name = "") => {
    if (!name) return "NA";
    return name
      .trim()
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0].toUpperCase())
      .join("");
  };

  const handleLogout = async () => {
    await signOut(auth);
    router.push("/login");
  };

  return (
    <header className="sticky top-0 z-30 h-16 bg-slate-900/80 backdrop-blur border-b border-slate-800">
      <div className="h-full px-4 md:px-6 flex items-center justify-between gap-4">
        {/* Left */}
        <div className="flex items-center gap-3">
          {/* Mobile menu */}
          <button
            onClick={onMenuClick}
            className="md:hidden h-9 w-9 flex items-center justify-center rounded-lg border border-slate-700 bg-slate-900 hover:bg-slate-800 transition"
          >
            <Menu className="h-4 w-4 text-slate-300" />
          </button>

          {/* Title */}
          <div>
            <h1 className="text-sm md:text-base font-semibold text-white">
              Advisor Dashboard
            </h1>
            <p className="text-[11px] text-slate-400">
              Guide startups & manage advisory sessions
            </p>
          </div>
        </div>

        {/* Search */}
        <div className="hidden lg:flex flex-1 max-w-md">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search startups, clients..."
              className="w-full rounded-xl bg-slate-800/70 border border-slate-700 pl-9 pr-3 py-2 text-sm text-slate-200 placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
          </div>
        </div>

        {/* Right */}
        <div className="flex items-center gap-3">
          {/* Notifications */}
          <button className="relative h-9 w-9 flex items-center justify-center rounded-lg border border-slate-700 bg-slate-900 hover:bg-slate-800 transition">
            <Bell className="h-4 w-4 text-slate-300" />
            <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-indigo-500" />
          </button>

          {/* User */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setOpen((v) => !v)}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/70 px-2.5 md:px-3 py-1.5 hover:bg-slate-800/80 transition"
            >
              <div className="h-7 w-7 rounded-full bg-linear-to-br from-indigo-400 to-purple-400 text-[11px] flex items-center justify-center font-semibold text-slate-900">
                {getInitials(currentUser?.name)}
              </div>

              <div className="hidden sm:flex flex-col items-start">
                <span className="text-[11px] font-medium text-slate-100">
                  {currentUser?.name || "No Name"}
                </span>
                <span className="text-[10px] text-indigo-400">
                  Verified Advisor
                </span>
              </div>

              <ChevronDown
                className={`hidden sm:block h-3.5 w-3.5 text-slate-400 transition ${
                  open ? "rotate-180" : ""
                }`}
              />
            </button>

            {open && (
              <div className="absolute right-0 top-full mt-2 w-48 rounded-xl border border-slate-800 bg-slate-900 shadow-xl z-50">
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
