"use client";

import {
  Search,
  Filter,
  Rocket,
  TrendingUp,
  CalendarCheck,
  ArrowUpRight,
} from "lucide-react";

const startups = [
  {
    name: "PayFlow",
    founder: "Rahul Mehta",
    industry: "FinTech",
    stage: "Seed",
    traction: "Growing",
    sessions: 12,
    status: "Active",
  },
  {
    name: "HealthBridge",
    founder: "Ananya Singh",
    industry: "HealthTech",
    stage: "Pre-Series A",
    traction: "Strong",
    sessions: 9,
    status: "Active",
  },
  {
    name: "EduStack",
    founder: "Vikram Rao",
    industry: "EdTech",
    stage: "Early",
    traction: "Moderate",
    sessions: 4,
    status: "Paused",
  },
];

export default function StartupsPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-white">Startups</h1>
          <p className="text-slate-400 text-sm">
            Monitor startups you are advising
          </p>
        </div>

        <button className="rounded-xl bg-indigo-600 px-4 py-2 text-sm text-white hover:bg-indigo-500">
          + Add Startup
        </button>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col lg:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            placeholder="Search startups, founders..."
            className="w-full rounded-xl bg-slate-900 border border-slate-800 pl-10 pr-4 py-2 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>

        <button className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900 px-4 py-2 text-sm text-white hover:border-indigo-500">
          <Filter className="h-4 w-4" />
          Filters
        </button>
      </div>

      {/* Summary Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {[
          { label: "Total Startups", value: "18", icon: Rocket },
          { label: "High Traction", value: "7", icon: TrendingUp },
          { label: "Sessions This Month", value: "21", icon: CalendarCheck },
        ].map((item, i) => (
          <div
            key={i}
            className="rounded-2xl border border-slate-800 bg-linear-to-b from-slate-900 to-slate-950 p-6"
          >
            <item.icon className="h-6 w-6 text-indigo-400" />
            <p className="mt-3 text-sm text-slate-400">{item.label}</p>
            <p className="text-2xl font-bold text-white">{item.value}</p>
          </div>
        ))}
      </div>

      {/* Startups Table */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900 overflow-hidden">
        <div className="p-6 border-b border-slate-800">
          <h2 className="text-lg font-semibold text-white">
            Startup Portfolio
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-800/40 text-slate-400">
              <tr>
                <th className="text-left px-6 py-3">Startup</th>
                <th className="text-left px-6 py-3">Founder</th>
                <th className="text-left px-6 py-3">Industry</th>
                <th className="text-left px-6 py-3">Stage</th>
                <th className="text-left px-6 py-3">Traction</th>
                <th className="text-left px-6 py-3">Sessions</th>
                <th className="text-left px-6 py-3">Status</th>
                <th className="px-6 py-3"></th>
              </tr>
            </thead>

            <tbody>
              {startups.map((startup, i) => (
                <tr
                  key={i}
                  className="border-t border-slate-800 hover:bg-slate-800/40"
                >
                  <td className="px-6 py-4 text-white font-medium">
                    {startup.name}
                  </td>
                  <td className="px-6 py-4 text-slate-300">
                    {startup.founder}
                  </td>
                  <td className="px-6 py-4 text-slate-400">
                    {startup.industry}
                  </td>
                  <td className="px-6 py-4 text-slate-300">{startup.stage}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs ${
                        startup.traction === "Strong"
                          ? "bg-emerald-500/10 text-emerald-400"
                          : startup.traction === "Growing"
                          ? "bg-indigo-500/10 text-indigo-400"
                          : "bg-slate-500/10 text-slate-400"
                      }`}
                    >
                      {startup.traction}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-300">
                    {startup.sessions}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs ${
                        startup.status === "Active"
                          ? "bg-emerald-500/10 text-emerald-400"
                          : "bg-amber-500/10 text-amber-400"
                      }`}
                    >
                      {startup.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="inline-flex items-center gap-1 text-indigo-400 hover:text-indigo-300">
                      View
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
