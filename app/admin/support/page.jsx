"use client";

import { Search, MoreVertical, LifeBuoy } from "lucide-react";

const tickets = [
  {
    id: "SUP-1201",
    subject: "Investment not reflected",
    user: "Rohit Sharma",
    category: "Payments",
    priority: "High",
    status: "Open",
    updated: "10 mins ago",
  },
  {
    id: "SUP-1202",
    subject: "KYC verification delay",
    user: "Ananya Verma",
    category: "KYC",
    priority: "Medium",
    status: "Pending",
    updated: "2 hours ago",
  },
];

export default function SupportPage() {
  return (
    <div className="p-6 space-y-6 text-white">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Support</h1>
          <p className="text-slate-400 text-sm">
            Handle customer support tickets and escalations
          </p>
        </div>
        <button className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-black px-4 py-2 rounded-lg font-medium">
          <LifeBuoy size={18} />
          Create Ticket
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: "Open Tickets", value: "64" },
          { label: "Pending Response", value: "18" },
          { label: "Resolved Today", value: "32" },
          { label: "SLA Breaches", value: "3" },
        ].map((item, i) => (
          <div
            key={i}
            className="bg-[#0B1228]/70 border border-white/10 rounded-xl p-4"
          >
            <p className="text-slate-400 text-sm">{item.label}</p>
            <h3 className="text-xl font-semibold mt-1">{item.value}</h3>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-4 border-b border-white/10 text-sm">
        {["All", "Open", "Pending", "Resolved", "Escalated"].map((tab, idx) => (
          <button
            key={idx}
            className={`pb-3 ${
              idx === 0
                ? "text-emerald-400 border-b-2 border-emerald-400"
                : "text-slate-400 hover:text-white"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-4 bg-[#0B1228]/70 border border-white/10 rounded-xl p-4">
        <div className="relative flex-1">
          <Search
            className="absolute left-3 top-2.5 text-slate-400"
            size={18}
          />
          <input
            placeholder="Search tickets, users, IDs..."
            className="w-full bg-transparent border border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-emerald-500"
          />
        </div>

        <select className="bg-transparent border border-white/10 rounded-lg px-3 py-2 text-sm">
          <option>All Priorities</option>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        <select className="bg-transparent border border-white/10 rounded-lg px-3 py-2 text-sm">
          <option>All Categories</option>
          <option>Payments</option>
          <option>KYC</option>
          <option>Deals</option>
          <option>Technical</option>
        </select>
      </div>

      {/* Tickets Table */}
      <div className="bg-[#0B1228]/70 border border-white/10 rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-black/30 text-slate-400">
            <tr>
              <th className="px-6 py-4 text-left">Ticket ID</th>
              <th>Subject</th>
              <th>User</th>
              <th>Category</th>
              <th>Priority</th>
              <th>Status</th>
              <th>Updated</th>
              <th className="px-6 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {tickets.map((t) => (
              <tr
                key={t.id}
                className="border-t border-white/5 hover:bg-white/5 transition"
              >
                <td className="px-6 py-4 font-medium">{t.id}</td>
                <td>{t.subject}</td>
                <td>{t.user}</td>
                <td>{t.category}</td>
                <td>
                  <span
                    className={`px-2 py-1 rounded-md text-xs font-medium ${
                      t.priority === "High"
                        ? "bg-red-500/20 text-red-400"
                        : t.priority === "Medium"
                        ? "bg-amber-500/20 text-amber-400"
                        : "bg-emerald-500/20 text-emerald-400"
                    }`}
                  >
                    {t.priority}
                  </span>
                </td>
                <td className="text-slate-400">{t.status}</td>
                <td className="text-slate-400">{t.updated}</td>
                <td className="px-6 text-right">
                  <button className="p-2 hover:bg-white/10 rounded-lg">
                    <MoreVertical size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-white/10 text-sm text-slate-400">
          Showing 1–10 of 214 tickets
        </div>
      </div>
    </div>
  );
}
