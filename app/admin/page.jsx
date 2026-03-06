"use client";

import {
  ArrowUpRight,
  ArrowDownRight,
  TrendingUp,
  Users,
  BadgeIndianRupee,
  BriefcaseBusiness,
  Clock,
  MoreHorizontal,
} from "lucide-react";

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      {/* Top KPIs */}
      <section className="grid gap-4 md:gap-6 grid-cols-1 sm:grid-cols-2 xl:grid-cols-4">
        {/* Total AUM */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 md:p-5 flex flex-col gap-3 shadow-lg shadow-emerald-500/5">
          <div className="flex items-center justify-between gap-2">
            <div className="text-xs font-medium uppercase tracking-wide text-slate-400">
              Total AUM
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 text-[11px] px-2 py-0.5 text-emerald-300">
              <ArrowUpRight className="h-3 w-3" />
              +8.4%
            </span>
          </div>
          <div className="flex items-end justify-between gap-2">
            <div>
              <div className="text-2xl md:text-3xl font-semibold text-slate-50">
                ₹12.4Cr
              </div>
              <div className="text-[11px] text-slate-400 mt-1">
                vs. last 30 days
              </div>
            </div>
            <div className="h-10 w-16 rounded-xl bg-linear-to-tr from-emerald-500/20 via-emerald-400/10 to-cyan-400/10 flex items-end justify-evenly overflow-hidden">
              <div className="w-1.5 h-4 rounded-t-full bg-emerald-400/80" />
              <div className="w-1.5 h-6 rounded-t-full bg-emerald-400" />
              <div className="w-1.5 h-3 rounded-t-full bg-emerald-300/80" />
              <div className="w-1.5 h-7 rounded-t-full bg-emerald-500" />
            </div>
          </div>
        </div>

        {/* Active Investors */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 md:p-5 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <div className="text-xs font-medium uppercase tracking-wide text-slate-400">
              Active Investors
            </div>
            <Users className="h-4 w-4 text-slate-400" />
          </div>
          <div className="flex items-end justify-between gap-2">
            <div>
              <div className="text-2xl md:text-3xl font-semibold text-slate-50">
                1,245
              </div>
              <div className="text-[11px] text-slate-400 mt-1">
                37 new this week
              </div>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 text-[11px] px-2 py-0.5 text-emerald-300">
              <ArrowUpRight className="h-3 w-3" />
              +3.2%
            </span>
          </div>
        </div>

        {/* Live Deals */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 md:p-5 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <div className="text-xs font-medium uppercase tracking-wide text-slate-400">
              Live Deals
            </div>
            <BriefcaseBusiness className="h-4 w-4 text-slate-400" />
          </div>
          <div className="flex items-end justify-between gap-2">
            <div>
              <div className="text-2xl md:text-3xl font-semibold text-slate-50">
                24
              </div>
              <div className="text-[11px] text-slate-400 mt-1">
                6 closing this week
              </div>
            </div>
            <div className="text-right">
              <div className="text-[11px] text-emerald-300">+4 new</div>
              <div className="text-[10px] text-slate-500">last 7 days</div>
            </div>
          </div>
        </div>

        {/* Pending KYCs */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 md:p-5 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <div className="text-xs font-medium uppercase tracking-wide text-slate-400">
              Pending KYCs
            </div>
            <Clock className="h-4 w-4 text-slate-400" />
          </div>
          <div className="flex items-end justify-between gap-2">
            <div>
              <div className="text-2xl md:text-3xl font-semibold text-amber-300">
                19
              </div>
              <div className="text-[11px] text-slate-400 mt-1">
                Avg age 3.2 days
              </div>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/10 text-[11px] px-2 py-0.5 text-rose-300">
              <ArrowDownRight className="h-3 w-3" />
              SLA risk
            </span>
          </div>
        </div>
      </section>

      {/* Middle: Activity + Funnel */}
      <section className="grid gap-4 md:gap-6 grid-cols-1 xl:grid-cols-3">
        {/* Investment Activity (2 cols span) */}
        <div className="xl:col-span-2 rounded-2xl border border-slate-800 bg-slate-900/60 p-4 md:p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-semibold text-slate-100 flex items-center gap-2">
                Investment Activity
                <span className="inline-flex items-center gap-1 text-[10px] rounded-full bg-emerald-500/10 text-emerald-300 px-2 py-0.5">
                  <TrendingUp className="h-3 w-3" />
                  Last 14 days
                </span>
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Daily invested volume (₹) across all live deals.
              </p>
            </div>
            <div className="flex items-center gap-2 text-[11px]">
              <button className="px-2.5 py-1 rounded-full bg-slate-800 text-slate-200 border border-slate-700">
                14D
              </button>
              <button className="px-2.5 py-1 rounded-full text-slate-400 hover:text-slate-100 hover:bg-slate-800">
                30D
              </button>
              <button className="px-2.5 py-1 rounded-full text-slate-400 hover:text-slate-100 hover:bg-slate-800">
                90D
              </button>
            </div>
          </div>

          {/* Fake chart using simple bars */}
          <div className="mt-2 h-40 md:h-48 flex items-end gap-1.5 rounded-xl bg-slate-950/60 p-3 border border-slate-800/80">
            {[20, 35, 30, 45, 38, 60, 55, 80, 72, 64, 78, 90, 82, 88].map(
              (h, idx) => (
                <div
                  key={idx}
                  className="flex-1 flex items-end group"
                  title={`₹${h}L`}
                >
                  <div
                    className="w-full rounded-t-xl bg-linear-to-t from-emerald-500/60 via-emerald-400/60 to-cyan-400/70 group-hover:from-emerald-400 group-hover:to-cyan-300 transition-all"
                    style={{ height: `${h}%` }}
                  />
                </div>
              )
            )}
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-[11px] text-slate-400">
            <div className="flex items-center gap-2">
              <span className="h-2 w-6 rounded-full bg-linear-to-r from-emerald-500 to-cyan-400" />
              <span>Invested volume (₹L)</span>
            </div>
            <div className="flex items-center gap-4">
              <span>
                Today: <span className="text-emerald-300">₹46.2L</span>
              </span>
              <span>
                Peak (14D): <span className="text-emerald-300">₹90.0L</span>
              </span>
            </div>
          </div>
        </div>

        {/* Conversion Funnel */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 md:p-5 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold text-slate-100">
                Conversion Funnel
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Visitor → Investor → First investment.
              </p>
            </div>
            <MoreHorizontal className="h-4 w-4 text-slate-500" />
          </div>

          <div className="space-y-3 mt-1">
            {/* Visitors */}
            <div>
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="text-slate-300">Visitors</span>
                <span className="text-slate-400">18,230</span>
              </div>
              <div className="h-2.5 rounded-full bg-slate-800 overflow-hidden">
                <div className="h-full w-full bg-linear-to-r from-slate-500 via-emerald-500 to-cyan-400" />
              </div>
            </div>
            {/* Signups */}
            <div>
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="text-slate-300">Signups</span>
                <span className="text-slate-400">2,310 (12.7%)</span>
              </div>
              <div className="h-2.5 rounded-full bg-slate-800 overflow-hidden">
                <div className="h-full w-[48%] bg-linear-to-r from-emerald-500 to-cyan-400" />
              </div>
            </div>
            {/* KYC Completed */}
            <div>
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="text-slate-300">KYC Completed</span>
                <span className="text-slate-400">1,420 (61.5%)</span>
              </div>
              <div className="h-2.5 rounded-full bg-slate-800 overflow-hidden">
                <div className="h-full w-[28%] bg-linear-to-r from-emerald-500 to-cyan-400" />
              </div>
            </div>
            {/* First Investment */}
            <div>
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="text-slate-300">First Investment</span>
                <span className="text-slate-400">935 (65.8%)</span>
              </div>
              <div className="h-2.5 rounded-full bg-slate-800 overflow-hidden">
                <div className="h-full w-[18%] bg-linear-to-r from-emerald-500 to-cyan-400" />
              </div>
            </div>
          </div>

          <div className="mt-2 text-[11px] text-slate-400">
            Highest drop:{" "}
            <span className="text-amber-300 font-medium">
              Visitors → Signups
            </span>
            . Consider refining landing page & onboarding.
          </div>
        </div>
      </section>

      {/* Bottom: Tables */}
      <section className="grid gap-4 md:gap-6 grid-cols-1 xl:grid-cols-2">
        {/* Latest Investments */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 md:p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-semibold text-slate-100">
                Latest Investments
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Recent transactions across all live deals.
              </p>
            </div>
            <button className="text-[11px] text-emerald-300 hover:underline">
              View all
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full text-xs">
              <thead>
                <tr className="text-left text-[11px] uppercase tracking-wide text-slate-500 border-b border-slate-800">
                  <th className="py-2 pr-3">Investor</th>
                  <th className="py-2 pr-3">Deal</th>
                  <th className="py-2 pr-3">Amount</th>
                  <th className="py-2 pr-3">Status</th>
                  <th className="py-2 pr-3 text-right">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {[
                  {
                    investor: "Rahul Mehta",
                    deal: "FinTech Growth Fund I",
                    amount: "₹2,50,000",
                    status: "Completed",
                    time: "12 min ago",
                  },
                  {
                    investor: "Ananya Patel",
                    deal: "SolarGrid Infra SPV",
                    amount: "₹1,00,000",
                    status: "Pending",
                    time: "26 min ago",
                  },
                  {
                    investor: "Arjun Shah",
                    deal: "D2C Wellness Brands",
                    amount: "₹75,000",
                    status: "Completed",
                    time: "1 hr ago",
                  },
                  {
                    investor: "Priya Nair",
                    deal: "LogiChain Logistics",
                    amount: "₹3,00,000",
                    status: "Failed",
                    time: "2 hr ago",
                  },
                ].map((row, idx) => (
                  <tr key={idx} className="text-[11px]">
                    <td className="py-2.5 pr-3 whitespace-nowrap text-slate-100">
                      {row.investor}
                    </td>
                    <td className="py-2.5 pr-3 whitespace-nowrap text-slate-300">
                      {row.deal}
                    </td>
                    <td className="py-2.5 pr-3 whitespace-nowrap text-emerald-300">
                      {row.amount}
                    </td>
                    <td className="py-2.5 pr-3">
                      <span
                        className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] border ${
                          row.status === "Completed"
                            ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                            : row.status === "Pending"
                            ? "border-amber-500/40 bg-amber-500/10 text-amber-300"
                            : "border-rose-500/40 bg-rose-500/10 text-rose-300"
                        }`}
                      >
                        {row.status}
                      </span>
                    </td>
                    <td className="py-2.5 pr-3 text-right text-slate-400 whitespace-nowrap">
                      {row.time}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top Performing Deals */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 md:p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-semibold text-slate-100">
                Top Performing Deals
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Based on amount raised vs target.
              </p>
            </div>
            <button className="text-[11px] text-emerald-300 hover:underline">
              Manage deals
            </button>
          </div>

          <div className="space-y-3">
            {[
              {
                name: "FinTech Growth Fund I",
                category: "Fund · FinTech",
                raised: "₹4.2Cr",
                target: "₹5Cr",
                progress: 84,
              },
              {
                name: "SolarGrid Infra SPV",
                category: "SPV · Clean Energy",
                raised: "₹2.8Cr",
                target: "₹3Cr",
                progress: 93,
              },
              {
                name: "D2C Wellness Brands",
                category: "Equity · Consumer",
                raised: "₹1.9Cr",
                target: "₹2.5Cr",
                progress: 76,
              },
              {
                name: "LogiChain Logistics",
                category: "Debt · Logistics",
                raised: "₹1.2Cr",
                target: "₹2Cr",
                progress: 60,
              },
            ].map((deal, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-slate-800/70 bg-slate-950/50 p-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-medium text-slate-100">
                        {deal.name}
                      </span>
                      {idx === 1 && (
                        <span className="text-[10px] rounded-full bg-emerald-500/10 text-emerald-300 px-1.5 py-0.5">
                          Hot
                        </span>
                      )}
                    </div>
                    <div className="text-[11px] text-slate-400 mt-0.5">
                      {deal.category}
                    </div>
                  </div>
                  <BadgeIndianRupee className="h-4 w-4 text-slate-500" />
                </div>

                <div className="mt-2 flex items-center justify-between text-[11px] text-slate-400">
                  <span>
                    Raised:{" "}
                    <span className="text-emerald-300">{deal.raised}</span>
                  </span>
                  <span>Target: {deal.target}</span>
                </div>

                <div className="mt-2 h-2.5 rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className={`h-full bg-linear-to-r ${
                      deal.progress > 90
                        ? "from-emerald-500 to-cyan-400"
                        : "from-emerald-500 to-emerald-400"
                    }`}
                    style={{ width: `${deal.progress}%` }}
                  />
                </div>

                <div className="mt-1.5 text-[10px] text-slate-400 flex items-center justify-between">
                  <span>Progress</span>
                  <span className="text-emerald-300 font-medium">
                    {deal.progress}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
