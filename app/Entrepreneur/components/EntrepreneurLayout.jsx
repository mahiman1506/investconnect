"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";

import EntrepreneurSidebar from "./Sidebar";
import EntrepreneurHeader from "./Header";
import Loading from "@/components/loading";

export default function EntrepreneurLayout({ children }) {
  const [collapsed, setCollapsed] = useState(false);
  const [unauthorized, setUnauthorized] = useState(false);

  const pathname = usePathname();
  const router = useRouter();

  const { user, role, loading } = useAuth();

  useEffect(() => {
    if (!loading && !role) {
      router.push("/login");
      return;
    }
  }, [role, loading, router]);

  useEffect(() => {
    if (!loading && role && role !== "Entrepreneur") {
      setUnauthorized(true);

      const timer = setTimeout(() => {
        router.push("/");
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [role, loading, router]);

  if (unauthorized) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 px-6">
        <div className="max-w-md w-full rounded-2xl border border-amber-400/30 bg-amber-400/10 p-6 text-center animate-fade-in">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-amber-400/20 text-amber-400 text-xl font-bold">
            !
          </div>

          <h2 className="text-xl font-semibold text-amber-400">
            You are not an Entrepreneur
          </h2>

          <p className="mt-2 text-sm text-slate-300">
            You do not have permission to access the Entrepreneur Panel.
          </p>

          <p className="mt-4 text-xs text-slate-400">Redirecting to home…</p>
        </div>
      </div>
    );
  }

  if (loading)
    return (
      <div className="flex flex-col gap-1 min-h-screen items-center justify-center bg-slate-950">
        <Loading />
        <p className="text-white text-2xl">Entrepreneur Loading</p>
      </div>
    );
  if (role !== "Entrepreneur") return null;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <EntrepreneurSidebar
        collapsed={collapsed}
        onToggle={() => setCollapsed((p) => !p)}
        activeHref={pathname}
      />

      <div
        className={`flex flex-col min-h-screen transition-all duration-300
          ${collapsed ? "md:ml-20" : "md:ml-64"}`}
      >
        <EntrepreneurHeader />
        <section className="flex-1 p-4 md:p-6 overflow-y-auto">
          {children}
        </section>
      </div>
    </div>
  );
}
