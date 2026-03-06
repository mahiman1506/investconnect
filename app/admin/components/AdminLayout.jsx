"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import AdminSidebar from "./Sidebar";
import AdminHeader from "./Header";
import { useAuth } from "@/context/AuthContext";

import BouncingText from "@/app/components/BouncingText";
import Loading from "@/components/loading";

export default function AdminLayout({ children }) {
  const [collapsed, setCollapsed] = useState(false);
  const [unauthorized, setUnauthorized] = useState(false);

  const pathname = usePathname();
  const router = useRouter();
  const { role, loading } = useAuth();

  useEffect(() => {
    if (!loading && !role) {
      router.push("/login");
      return;
    }

    if (!loading && role && role !== "admin") {
      setUnauthorized(true);

      const timer = setTimeout(() => {
        router.push("/");
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [role, loading, router]);

  if (loading)
    return (
      <div className="flex flex-col gap-1 bg-slate-900 h-screen w-full items-center justify-center">
        <Loading />
        <BouncingText
          text="Admin Loading"
          className="text-white text-2xl font-semibold tracking-wide"
        />
      </div>
    );

  if (unauthorized) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 px-6">
        <div className="max-w-md w-full rounded-2xl border border-red-500/30 bg-red-500/10 p-6 text-center animate-fade-in">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-500/20 text-red-400 text-xl font-bold">
            !
          </div>

          <h2 className="text-xl font-semibold text-red-400">
            You are not an admin
          </h2>

          <p className="mt-2 text-sm text-slate-300">
            You do not have permission to access the Admin Panel.
          </p>

          <p className="mt-4 text-xs text-slate-400">Redirecting to home…</p>
        </div>
      </div>
    );
  }

  if (role !== "admin") return null;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <AdminSidebar
        collapsed={collapsed}
        onToggle={() => setCollapsed((p) => !p)}
        activeHref={pathname}
      />

      <div
        className={`flex flex-col min-h-screen transition-all duration-300 ${
          collapsed ? "md:ml-20" : "md:ml-64"
        }`}
      >
        <AdminHeader />
        <section className="flex-1 p-4 md:p-6 overflow-y-auto">
          {children}
        </section>
      </div>
    </div>
  );
}
