"use client";

import {
  Search,
  Filter,
  CalendarPlus,
  Video,
  Clock,
  Users,
  ArrowUpRight,
} from "lucide-react";

const meetings = [
  {
    title: "Strategy Review",
    startup: "PayFlow",
    client: "Rahul Mehta",
    time: "Today · 4:00 PM",
    duration: "45 mins",
    type: "Online",
    status: "Upcoming",
  },
  {
    title: "Fundraising Discussion",
    startup: "HealthBridge",
    client: "Ananya Singh",
    time: "Tomorrow · 11:30 AM",
    duration: "60 mins",
    type: "Online",
    status: "Upcoming",
  },
  {
    title: "Product Roadmap",
    startup: "EduStack",
    client: "Vikram Rao",
    time: "Last Week",
    duration: "40 mins",
    type: "Online",
    status: "Completed",
  },
];

export default function MeetingsPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-white">Meetings</h1>
          <p className="text-slate-400 text-sm">
            Manage and track your advisory meetings
          </p>
        </div>

        <button className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-sm text-white hover:bg-indigo-500">
          <CalendarPlus className="h-4 w-4" />
          Schedule Meeting
        </button>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col lg:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            placeholder="Search meetings, startups, clients..."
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
          { label: "Upcoming Meetings", value: "6", icon: Clock },
          { label: "Meetings This Month", value: "18", icon: CalendarPlus },
          { label: "Clients Attended", value: "12", icon: Users },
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

      {/* Meetings List */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900 overflow-hidden">
        <div className="p-6 border-b border-slate-800">
          <h2 className="text-lg font-semibold text-white">
            Scheduled Meetings
          </h2>
        </div>

        <div className="divide-y divide-slate-800">
          {meetings.map((meeting, i) => (
            <div
              key={i}
              className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 p-6 hover:bg-slate-800/40"
            >
              <div className="space-y-1">
                <p className="text-white font-medium">{meeting.title}</p>
                <p className="text-sm text-slate-400">
                  {meeting.startup} · {meeting.client}
                </p>
                <p className="text-xs text-slate-500">
                  {meeting.time} · {meeting.duration}
                </p>
              </div>

              <div className="flex items-center gap-4">
                <span
                  className={`rounded-full px-3 py-1 text-xs ${
                    meeting.status === "Upcoming"
                      ? "bg-indigo-500/10 text-indigo-400"
                      : "bg-emerald-500/10 text-emerald-400"
                  }`}
                >
                  {meeting.status}
                </span>

                <span className="rounded-full bg-slate-700/40 px-3 py-1 text-xs text-slate-300">
                  {meeting.type}
                </span>

                <button className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm text-white hover:bg-indigo-500">
                  <Video className="h-4 w-4" />
                  Join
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
