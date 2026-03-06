"use client";

import {
  Users,
  Briefcase,
  CalendarCheck,
  IndianRupee,
  ArrowUpRight,
} from "lucide-react";

const stats = [
  {
    label: "Total Clients",
    value: "42",
    icon: Users,
    trend: "+12%",
  },
  {
    label: "Active Startups",
    value: "18",
    icon: Briefcase,
    trend: "+5%",
  },
  {
    label: "Sessions This Month",
    value: "27",
    icon: CalendarCheck,
    trend: "+9%",
  },
  {
    label: "Advisor Earnings",
    value: "₹1,24,000",
    icon: IndianRupee,
    trend: "+18%",
  },
];

export default function AdvisorDashboard() {
  return (
    <div className="space-y-8">
      {/* Heading */}
      <div>
        <h1 className="text-2xl font-semibold text-white">
          Business Advisor Dashboard
        </h1>
        <p className="text-slate-400 mt-1">
          Overview of your advisory activity and performance
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        {stats.map((item, i) => (
          <div
            key={i}
            className="rounded-2xl border border-slate-800 bg-linear-to-b from-slate-900 to-slate-950 p-6"
          >
            <div className="flex items-center justify-between">
              <item.icon className="h-6 w-6 text-indigo-400" />
              <span className="flex items-center text-sm text-emerald-400">
                {item.trend}
                <ArrowUpRight className="h-4 w-4 ml-1" />
              </span>
            </div>
            <div className="mt-4">
              <p className="text-sm text-slate-400">{item.label}</p>
              <p className="text-2xl font-bold text-white mt-1">{item.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Upcoming Sessions */}
        <div className="xl:col-span-2 rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="text-lg font-semibold text-white mb-4">
            Upcoming Advisory Sessions
          </h2>

          <div className="space-y-4">
            {["Fintech Startup A", "SaaS Growth Review", "Pitch Readiness"].map(
              (session, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between rounded-xl bg-slate-800/50 p-4"
                >
                  <div>
                    <p className="text-white font-medium">{session}</p>
                    <p className="text-sm text-slate-400">Tomorrow · 4:00 PM</p>
                  </div>
                  <button className="rounded-lg bg-indigo-600 px-4 py-2 text-sm text-white hover:bg-indigo-500">
                    Join
                  </button>
                </div>
              )
            )}
          </div>
        </div>

        {/* Active Startups */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="text-lg font-semibold text-white mb-4">
            Active Startups
          </h2>

          <div className="space-y-4">
            {["PayFlow", "HealthBridge", "EduStack"].map((startup, i) => (
              <div key={i} className="flex items-center justify-between">
                <div>
                  <p className="text-white font-medium">{startup}</p>
                  <p className="text-sm text-slate-400">
                    Strategy · Fundraising
                  </p>
                </div>
                <span className="text-xs rounded-full bg-emerald-500/10 px-3 py-1 text-emerald-400">
                  Active
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
        <h2 className="text-lg font-semibold text-white mb-4">Quick Actions</h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            "Schedule Session",
            "Upload Advisory Report",
            "View Performance Reports",
          ].map((action, i) => (
            <button
              key={i}
              className="rounded-xl border border-slate-700 bg-slate-800 p-4 text-left text-white hover:border-indigo-500 hover:bg-slate-800/70"
            >
              {action}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
