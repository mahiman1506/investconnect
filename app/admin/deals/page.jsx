"use client";

import { Search, Plus, MoreVertical } from "lucide-react";

const deals = [
  {
    id: "DL-1023",
    name: "Series A – FinPay",
    startup: "FinPay Pvt Ltd",
    type: "Equity",
    status: "Active",
    target: "₹5 Cr",
    raised: "₹3.2 Cr",
    investors: 24,
    updated: "2 hours ago",
  },
  {
    id: "DL-1024",
    name: "Seed Round – Healthify",
    startup: "Healthify Tech",
    type: "Convertible",
    status: "Funded",
    target: "₹1.5 Cr",
    raised: "₹1.5 Cr",
    investors: 12,
    updated: "1 day ago",
  },
];

export default function DealsPage() {
  return (
    <div className="p-6 space-y-6 text-white">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Deals</h1>
          <p className="text-slate-400 text-sm">
            Manage and track all investment deals
          </p>
        </div>
        <button className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-black px-4 py-2 rounded-lg font-medium">
          <Plus size={18} />
          Create Deal
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: "Total Deals", value: "128" },
          { label: "Active Deals", value: "42" },
          { label: "Funded Deals", value: "67" },
          { label: "Capital Raised", value: "₹124 Cr" },
        ].map((item, idx) => (
          <div
            key={idx}
            className="bg-[#0B1228]/70 border border-white/10 rounded-xl p-4"
          >
            <p className="text-slate-400 text-sm">{item.label}</p>
            <h3 className="text-xl font-semibold mt-1">{item.value}</h3>
          </div>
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
            placeholder="Search deals, startups, IDs..."
            className="w-full bg-transparent border border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-emerald-500"
          />
        </div>

        <select className="bg-transparent border border-white/10 rounded-lg px-3 py-2 text-sm">
          <option>All Status</option>
          <option>Draft</option>
          <option>Active</option>
          <option>Funded</option>
          <option>Closed</option>
        </select>

        <select className="bg-transparent border border-white/10 rounded-lg px-3 py-2 text-sm">
          <option>All Types</option>
          <option>Equity</option>
          <option>Debt</option>
          <option>Convertible</option>
        </select>
      </div>

      {/* Deals Table */}
      <div className="bg-[#0B1228]/70 border border-white/10 rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-black/30 text-slate-400">
            <tr>
              <th className="px-6 py-4 text-left">Deal</th>
              <th>Startup</th>
              <th>Type</th>
              <th>Status</th>
              <th>Target</th>
              <th>Raised</th>
              <th>Investors</th>
              <th>Updated</th>
              <th className="px-6 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {deals.map((deal) => (
              <tr
                key={deal.id}
                className="border-t border-white/5 hover:bg-white/5 transition"
              >
                <td className="px-6 py-4">
                  <p className="font-medium">{deal.name}</p>
                  <p className="text-xs text-slate-400">{deal.id}</p>
                </td>
                <td>{deal.startup}</td>
                <td>{deal.type}</td>
                <td>
                  <span
                    className={`px-2 py-1 rounded-md text-xs font-medium ${
                      deal.status === "Active"
                        ? "bg-emerald-500/20 text-emerald-400"
                        : deal.status === "Funded"
                        ? "bg-blue-500/20 text-blue-400"
                        : "bg-slate-500/20 text-slate-400"
                    }`}
                  >
                    {deal.status}
                  </span>
                </td>
                <td>{deal.target}</td>
                <td>{deal.raised}</td>
                <td>{deal.investors}</td>
                <td className="text-slate-400">{deal.updated}</td>
                <td className="px-6 text-right">
                  <button className="p-2 hover:bg-white/10 rounded-lg">
                    <MoreVertical size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Pagination */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-white/10 text-sm text-slate-400">
          <p>Showing 1–10 of 128 deals</p>
          <div className="flex gap-2">
            <button className="px-3 py-1 border border-white/10 rounded-lg">
              Prev
            </button>
            <button className="px-3 py-1 border border-white/10 rounded-lg">
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
