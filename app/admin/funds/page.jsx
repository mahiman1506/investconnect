"use client";

import { Search, MoreVertical, ArrowUpRight } from "lucide-react";

const transactions = [
  {
    id: "TXN-88921",
    ref: "Series A – FinPay",
    user: "Rohit Sharma",
    type: "Investment",
    amount: "₹5,00,000",
    status: "Completed",
    date: "12 Feb 2024",
  },
  {
    id: "TXN-88922",
    ref: "Seed – Healthify",
    user: "Ananya Verma",
    type: "Payout",
    amount: "₹2,50,000",
    status: "Pending",
    date: "13 Feb 2024",
  },
];

export default function FundsAndPayoutsPage() {
  return (
    <div className="p-6 space-y-6 text-white">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Funds & Payouts</h1>
          <p className="text-slate-400 text-sm">
            Monitor investments, escrow balances, and payouts
          </p>
        </div>
        <button className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-black px-4 py-2 rounded-lg font-medium">
          <ArrowUpRight size={18} />
          Initiate Payout
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: "Total Funds Collected", value: "₹180 Cr" },
          { label: "Escrow Balance", value: "₹42 Cr" },
          { label: "Total Paid Out", value: "₹128 Cr" },
          { label: "Pending Payouts", value: "₹10 Cr" },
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

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-4 bg-[#0B1228]/70 border border-white/10 rounded-xl p-4">
        <div className="relative flex-1">
          <Search
            className="absolute left-3 top-2.5 text-slate-400"
            size={18}
          />
          <input
            placeholder="Search transactions, deals, users..."
            className="w-full bg-transparent border border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-emerald-500"
          />
        </div>

        <select className="bg-transparent border border-white/10 rounded-lg px-3 py-2 text-sm">
          <option>All Types</option>
          <option>Investment</option>
          <option>Payout</option>
          <option>Refund</option>
        </select>

        <select className="bg-transparent border border-white/10 rounded-lg px-3 py-2 text-sm">
          <option>All Status</option>
          <option>Completed</option>
          <option>Pending</option>
          <option>Failed</option>
        </select>
      </div>

      {/* Transactions Table */}
      <div className="bg-[#0B1228]/70 border border-white/10 rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-black/30 text-slate-400">
            <tr>
              <th className="px-6 py-4 text-left">Transaction ID</th>
              <th>Reference</th>
              <th>User</th>
              <th>Type</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Date</th>
              <th className="px-6 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((txn) => (
              <tr
                key={txn.id}
                className="border-t border-white/5 hover:bg-white/5 transition"
              >
                <td className="px-6 py-4 font-medium">{txn.id}</td>
                <td>{txn.ref}</td>
                <td>{txn.user}</td>
                <td>{txn.type}</td>
                <td>{txn.amount}</td>
                <td>
                  <span
                    className={`px-2 py-1 rounded-md text-xs font-medium ${
                      txn.status === "Completed"
                        ? "bg-emerald-500/20 text-emerald-400"
                        : txn.status === "Pending"
                        ? "bg-amber-500/20 text-amber-400"
                        : "bg-red-500/20 text-red-400"
                    }`}
                  >
                    {txn.status}
                  </span>
                </td>
                <td className="text-slate-400">{txn.date}</td>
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
          <p>Showing 1–10 of 540 transactions</p>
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
