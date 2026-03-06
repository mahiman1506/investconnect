"use client";

import React from "react";
import {
  LayoutDashboard,
  Building2,
  TrendingUp,
  Users,
  FileText,
  Lightbulb,
  Landmark,
  Bell,
  Settings,
  ShieldCheck,
  HelpCircle,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const navSections = [
  {
    title: "Main",
    items: [
      { label: "Dashboard", icon: LayoutDashboard, href: "/Entrepreneur" },
      {
        label: "Startup Profile",
        icon: Building2,
        href: "/Entrepreneur/profile",
      },
      {
        label: "Fundraising",
        icon: TrendingUp,
        href: "/Entrepreneur/fundraising",
      },
      { label: "Investors", icon: Users, href: "/Entrepreneur/investors" },
      { label: "Pitch Deck", icon: FileText, href: "/Entrepreneur/pitch" },
    ],
  },
  {
    title: "Operations",
    items: [
      { label: "Advisors", icon: Lightbulb, href: "/Entrepreneur/advisors" },
      { label: "Loans", icon: Landmark, href: "/Entrepreneur/loans" },
      {
        label: "Notifications",
        icon: Bell,
        href: "/Entrepreneur/notifications",
      },
    ],
  },
  {
    title: "System",
    items: [
      {
        label: "Verification",
        icon: ShieldCheck,
        href: "/Entrepreneur/verification",
      },
      { label: "Settings", icon: Settings, href: "/Entrepreneur/settings" },
      { label: "Help", icon: HelpCircle, href: "/Entrepreneur/help" },
    ],
  },
];

export default function EntrepreneurSidebar({
  collapsed,
  onToggle,
  activeHref = "/Entrepreneur",
}) {
  return (
    <aside
      className={`fixed top-0 left-0 z-40
        ${collapsed ? "w-20" : "w-64"}
        bg-slate-900 border-r border-slate-800 h-screen hidden md:flex flex-col transition-all duration-300`}
    >
      {/* Top brand + toggle */}
      <div className="h-16 flex items-center justify-between gap-2 px-4 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-xl bg-emerald-500/15 flex items-center justify-center text-emerald-400 font-bold text-sm">
            IC
          </div>
          {!collapsed && (
            <div>
              <div className="text-sm text-emerald-300 font-semibold tracking-wide">
                InvestConnect
              </div>
              <div className="text-[11px] text-slate-400">
                Entrepreneur Panel
              </div>
            </div>
          )}
        </div>

        <button
          onClick={onToggle}
          className="h-8 w-8 flex items-center justify-center rounded-lg border border-slate-700 bg-slate-900/80 hover:bg-slate-800/80 transition"
        >
          {collapsed ? (
            <ChevronRight className="h-4 w-4 text-slate-300" />
          ) : (
            <ChevronLeft className="h-4 w-4 text-slate-300" />
          )}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-3 space-y-4">
        {navSections.map((section) => (
          <div key={section.title}>
            {!collapsed && (
              <div className="px-5 pb-1 text-[11px] font-medium uppercase tracking-wide text-slate-500">
                {section.title}
              </div>
            )}

            <div className="space-y-1">
              {section.items.map((item) => {
                const Icon = item.icon;
                const isActive = activeHref === item.href;

                return (
                  <a
                    key={item.href}
                    href={item.href}
                    className={`group mx-2 flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition-all
                      ${
                        isActive
                          ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/40 shadow-[0_0_12px_rgba(16,185,129,0.25)]"
                          : "text-slate-300 hover:bg-slate-800/80 hover:text-emerald-300 border border-transparent"
                      }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    {!collapsed && (
                      <span className="truncate">{item.label}</span>
                    )}
                    {collapsed && <span className="sr-only">{item.label}</span>}
                  </a>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-slate-800 text-[11px] text-slate-500">
        {!collapsed ? (
          <>
            <div className="font-medium text-slate-300">
              InvestConnect Entrepreneur
            </div>
            <div>© {new Date().getFullYear()}</div>
          </>
        ) : (
          <div className="text-center text-[10px] leading-tight">
            © {new Date().getFullYear()}
          </div>
        )}
      </div>
    </aside>
  );
}
