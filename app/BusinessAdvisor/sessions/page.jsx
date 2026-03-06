"use client";

import {
  Search,
  Filter,
  ClipboardList,
  Clock,
  CheckCircle,
  ArrowUpRight,
  FileText,
} from "lucide-react";

const sessions = [
  {
    topic: "Go-To-Market Strategy",
    startup: "PayFlow",
    client: "Rahul Mehta",
    date: "Today · 4:00 PM",
    duration: "60 mins",
    status: "Upcoming",
    outcome: "—",
  },
  {
    topic: "Fundraising Readiness",
    startup: "HealthBridge",
    client: "Ananya Singh",
    date: "Yesterday",
    duration: "45 mins",
    status: "Completed",
    outcome: "Pitch deck refined",
  },
  {
    topic: "Product Roadmap Review",
    startup: "EduStack",
    client: "Vikram Rao",
    date: "Last Week",
    duration: "40 mins",
    status: "Completed",
    outcome: "Milestones aligned",
  },
];

export default function AdvisorySessionsPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-white">
            Advisory Sessions
          </h1>
          <p className="text-slate-400 text-sm">
            Track and manage structured advisory engagements
          </p>
        </div>

        <button className="rounded-xl bg-indigo-600 px-4 py-2 text-sm text-white hover:bg-indigo-500">
          + New Session
        </button>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col lg:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            placeholder="Search sessions, startups, focus areas..."
            className="w-full rounded-xl bg-slate-900 border border-slate-800 pl-10 pr-4 py-2 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>

        <button className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900 px-4 py-2 text-sm text-white hover:border-indigo-500">
          <Filter className="h-4 w-4" />
          Filters
        </button>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {[
          { label: "Total Sessions", value: "46", icon: ClipboardList },
          { label: "Upcoming Sessions", value: "5", icon: Clock },
          { label: "Completed Sessions", value: "41", icon: CheckCircle },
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

      {/* Sessions List */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900 overflow-hidden">
        <div className="p-6 border-b border-slate-800">
          <h2 className="text-lg font-semibold text-white">
            Advisory Session History
          </h2>
        </div>

        <div className="divide-y divide-slate-800">
          {sessions.map((session, i) => (
            <div
              key={i}
              className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4 p-6 hover:bg-slate-800/40"
            >
              <div className="space-y-1">
                <p className="text-white font-medium">{session.topic}</p>
                <p className="text-sm text-slate-400">
                  {session.startup} · {session.client}
                </p>
                <p className="text-xs text-slate-500">
                  {session.date} · {session.duration}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <span
                  className={`rounded-full px-3 py-1 text-xs ${
                    session.status === "Upcoming"
                      ? "bg-indigo-500/10 text-indigo-400"
                      : "bg-emerald-500/10 text-emerald-400"
                  }`}
                >
                  {session.status}
                </span>

                {session.outcome !== "—" && (
                  <span className="rounded-full bg-slate-700/40 px-3 py-1 text-xs text-slate-300">
                    {session.outcome}
                  </span>
                )}

                <button className="flex items-center gap-2 rounded-lg border border-slate-700 px-3 py-2 text-sm text-white hover:border-indigo-500">
                  <FileText className="h-4 w-4" />
                  Notes
                </button>

                <button className="text-indigo-400 hover:text-indigo-300">
                  <ArrowUpRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
