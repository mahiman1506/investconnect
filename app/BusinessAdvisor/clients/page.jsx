"use client";

import {
  Search,
  Filter,
  Users,
  Calendar,
  FileText,
  ArrowUpRight,
} from "lucide-react";

const clients = [
  {
    name: "Rahul Mehta",
    company: "PayFlow",
    industry: "FinTech",
    sessions: 12,
    lastMeeting: "2 days ago",
    status: "Active",
  },
  {
    name: "Ananya Singh",
    company: "HealthBridge",
    industry: "HealthTech",
    sessions: 8,
    lastMeeting: "1 week ago",
    status: "Active",
  },
  {
    name: "Vikram Rao",
    company: "EduStack",
    industry: "EdTech",
    sessions: 4,
    lastMeeting: "3 weeks ago",
    status: "Inactive",
  },
];

export default function ClientsPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-white">Clients</h1>
          <p className="text-slate-400 text-sm">
            Manage and track your advisory clients
          </p>
        </div>

        <button className="rounded-xl bg-indigo-600 px-4 py-2 text-sm text-white hover:bg-indigo-500">
          + Add Client
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col lg:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            placeholder="Search clients, startups..."
            className="w-full rounded-xl bg-slate-900 border border-slate-800 pl-10 pr-4 py-2 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>

        <button className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900 px-4 py-2 text-sm text-white hover:border-indigo-500">
          <Filter className="h-4 w-4" />
          Filters
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {[
          { label: "Total Clients", value: "24", icon: Users },
          { label: "Sessions This Month", value: "18", icon: Calendar },
          { label: "Pending Reports", value: "6", icon: FileText },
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

      {/* Clients Table */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900 overflow-hidden">
        <div className="p-6 border-b border-slate-800">
          <h2 className="text-lg font-semibold text-white">Client List</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-800/40 text-slate-400">
              <tr>
                <th className="text-left px-6 py-3">Client</th>
                <th className="text-left px-6 py-3">Startup</th>
                <th className="text-left px-6 py-3">Industry</th>
                <th className="text-left px-6 py-3">Sessions</th>
                <th className="text-left px-6 py-3">Last Meeting</th>
                <th className="text-left px-6 py-3">Status</th>
                <th className="px-6 py-3"></th>
              </tr>
            </thead>

            <tbody>
              {clients.map((client, i) => (
                <tr
                  key={i}
                  className="border-t border-slate-800 hover:bg-slate-800/40"
                >
                  <td className="px-6 py-4 text-white font-medium">
                    {client.name}
                  </td>
                  <td className="px-6 py-4 text-slate-300">{client.company}</td>
                  <td className="px-6 py-4 text-slate-400">
                    {client.industry}
                  </td>
                  <td className="px-6 py-4 text-slate-300">
                    {client.sessions}
                  </td>
                  <td className="px-6 py-4 text-slate-400">
                    {client.lastMeeting}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs ${
                        client.status === "Active"
                          ? "bg-emerald-500/10 text-emerald-400"
                          : "bg-slate-500/10 text-slate-400"
                      }`}
                    >
                      {client.status}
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
