"use client";

import {
  Search,
  Filter,
  BarChart3,
  TrendingUp,
  FileBarChart,
  ArrowUpRight,
  Download,
} from "lucide-react";

const reports = [
  {
    title: "Monthly Performance Report",
    startup: "PayFlow",
    period: "September 2026",
    type: "Performance",
    generated: "2 days ago",
    status: "Ready",
  },
  {
    title: "Fundraising Readiness Report",
    startup: "HealthBridge",
    period: "Q3 2026",
    type: "Fundraising",
    generated: "1 week ago",
    status: "Ready",
  },
  {
    title: "Product Progress Summary",
    startup: "EduStack",
    period: "August 2026",
    type: "Product",
    generated: "3 weeks ago",
    status: "Draft",
  },
];

export default function ReportsPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-white">Reports</h1>
          <p className="text-slate-400 text-sm">
            Analyze progress and outcomes across startups
          </p>
        </div>

        <button className="rounded-xl bg-indigo-600 px-4 py-2 text-sm text-white hover:bg-indigo-500">
          + Generate Report
        </button>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col lg:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            placeholder="Search reports, startups, periods..."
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
          { label: "Total Reports", value: "68", icon: FileBarChart },
          { label: "Performance Reports", value: "34", icon: TrendingUp },
          { label: "Insights Generated", value: "21", icon: BarChart3 },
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

      {/* Reports Table */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900 overflow-hidden">
        <div className="p-6 border-b border-slate-800">
          <h2 className="text-lg font-semibold text-white">
            Generated Reports
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-800/40 text-slate-400">
              <tr>
                <th className="text-left px-6 py-3">Report</th>
                <th className="text-left px-6 py-3">Startup</th>
                <th className="text-left px-6 py-3">Period</th>
                <th className="text-left px-6 py-3">Type</th>
                <th className="text-left px-6 py-3">Generated</th>
                <th className="text-left px-6 py-3">Status</th>
                <th className="px-6 py-3"></th>
              </tr>
            </thead>

            <tbody>
              {reports.map((report, i) => (
                <tr
                  key={i}
                  className="border-t border-slate-800 hover:bg-slate-800/40"
                >
                  <td className="px-6 py-4 text-white font-medium">
                    {report.title}
                  </td>
                  <td className="px-6 py-4 text-slate-300">{report.startup}</td>
                  <td className="px-6 py-4 text-slate-400">{report.period}</td>
                  <td className="px-6 py-4 text-slate-300">{report.type}</td>
                  <td className="px-6 py-4 text-slate-400">
                    {report.generated}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs ${
                        report.status === "Ready"
                          ? "bg-emerald-500/10 text-emerald-400"
                          : "bg-amber-500/10 text-amber-400"
                      }`}
                    >
                      {report.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right flex items-center justify-end gap-3">
                    <button className="text-slate-400 hover:text-white">
                      <Download className="h-4 w-4" />
                    </button>
                    <button className="text-indigo-400 hover:text-indigo-300">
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
