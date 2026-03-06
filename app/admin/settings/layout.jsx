"use client";

import { usePathname } from "next/navigation";

export default function SettingsLayout({ children }) {
  const pathname = usePathname();

  const menu = [
    { name: "General", path: "/admin/settings" },
    { name: "Roles & Permissions", path: "/admin/settings/roles" },
    { name: "Security", path: "/admin/settings/security" },
    { name: "Notifications", path: "/admin/settings/notifications" },
    { name: "Integrations", path: "/admin/settings/integrations" },
    { name: "Billing & Limits", path: "/admin/settings/billing" },
    { name: "Audit & Logs", path: "/admin/settings/audit" },
  ];

  return (
    <div className="p-6 text-white grid grid-cols-12 gap-6">
      {/* Sidebar */}
      <aside className="col-span-12 md:col-span-3 bg-[#0B1228]/70 border border-white/10 rounded-xl p-4 space-y-2">
        {menu.map((item) => {
          const isActive = pathname === item.path;

          return (
            <a
              key={item.path}
              href={item.path}
              className={`w-full block px-3 py-2 rounded-lg transition ${
                isActive
                  ? "border border-emerald-400 bg-emerald-500/10 text-emerald-400"
                  : "text-slate-400 hover:bg-white/5 hover:text-white"
              }`}
            >
              {item.name}
            </a>
          );
        })}
      </aside>

      {/* Content */}
      <section className="col-span-12 md:col-span-9">{children}</section>
    </div>
  );
}
