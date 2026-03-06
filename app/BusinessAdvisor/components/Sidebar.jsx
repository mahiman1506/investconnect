"use client";

import React, { useState } from "react";
import {
  LayoutDashboard,
  Users,
  Briefcase,
  Calendar,
  FileText,
  BarChart3,
  Settings,
  HelpCircle,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import Link from "next/link";

const navSections = [
  {
    title: "Main",
    items: [
      {
        label: "Dashboard",
        icon: LayoutDashboard,
        href: "/BusinessAdvisor",
      },
      {
        label: "Clients",
        icon: Users,
        href: "/BusinessAdvisor/clients",
      },
      {
        label: "Startups",
        icon: Briefcase,
        href: "/BusinessAdvisor/startups",
      },
      {
        label: "Meetings",
        icon: Calendar,
        href: "/BusinessAdvisor/meetings",
      },
    ],
  },
  {
    title: "Advisory",
    items: [
      {
        label: "Advisory Sessions",
        icon: BarChart3,
        href: "/BusinessAdvisor/sessions",
      },
      {
        label: "Documents",
        icon: FileText,
        href: "/BusinessAdvisor/documents",
      },
      {
        label: "Reports",
        icon: FileText,
        href: "/BusinessAdvisor/reports",
      },
    ],
  },
  {
    title: "System",
    items: [
      {
        label: "Settings",
        icon: Settings,
        href: "/BusinessAdvisor/settings",
      },
      {
        label: "Help",
        icon: HelpCircle,
        href: "/BusinessAdvisor/help",
      },
    ],
  },
];

export default function AdvisorSidebar({
  collapsed = false,
  onToggle,
  activeHref = "/BusinessAdvisor",
}) {
  const [isCollapsed, setIsCollapsed] = useState(collapsed);

  const handleToggle = () => {
    setIsCollapsed((p) => !p);
    if (onToggle) onToggle();
  };

  return (
    <aside
      className={`fixed top-0 left-0 z-40
        ${isCollapsed ? "w-20" : "w-64"}
        bg-slate-900 border-r border-slate-800 h-screen hidden md:flex flex-col transition-all duration-300`}
    >
      {/* Top brand + toggle */}
      <div className="h-16 flex items-center justify-between gap-2 px-4 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-xl bg-indigo-500/15 flex items-center justify-center text-indigo-400 font-bold text-sm">
            IC
          </div>

          {!isCollapsed && (
            <div>
              <div className="text-sm text-indigo-300 font-semibold tracking-wide">
                InvestConnect
              </div>
              <div className="text-[11px] text-slate-400">
                Business Advisor Panel
              </div>
            </div>
          )}
        </div>

        <button
          onClick={handleToggle}
          className="h-8 w-8 flex items-center justify-center rounded-lg border border-slate-700 bg-slate-900/80 hover:bg-slate-800/80 transition"
        >
          {isCollapsed ? (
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
            {!isCollapsed && (
              <div className="px-5 pb-1 text-[11px] font-medium uppercase tracking-wide text-slate-500">
                {section.title}
              </div>
            )}

            <div className="space-y-1">
              {section.items.map((item) => {
                const Icon = item.icon;
                const isActive = activeHref === item.href;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`group mx-2 flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition-all
                      ${
                        isActive
                          ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/40 shadow-[0_0_12px_rgba(99,102,241,0.25)]"
                          : "text-slate-300 hover:bg-slate-800/80 hover:text-indigo-300 border border-transparent"
                      }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    {!isCollapsed && (
                      <span className="truncate">{item.label}</span>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-slate-800 text-[11px] text-slate-500">
        {!isCollapsed ? (
          <>
            <div className="font-medium text-slate-300">
              InvestConnect Business Advisor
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
