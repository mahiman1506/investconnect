"use client";

import React from "react";
import {
  IndianRupee,
  Clock,
  CheckCircle,
  XCircle,
  Eye,
  Download,
} from "lucide-react";

const disbursements = [
  {
    id: "DB-401",
    borrower: "Aarav Industries",
    loanId: "LN-1021",
    amount: "₹12,50,000",
    date: "14 Jan 2026",
    mode: "NEFT",
    status: "Completed",
  },
  {
    id: "DB-402",
    borrower: "Mehta Traders",
    loanId: "LN-1022",
    amount: "₹5,00,000",
    date: "13 Jan 2026",
    mode: "RTGS",
    status: "Pending",
  },
  {
    id: "DB-403",
    borrower: "Riya Enterprises",
    loanId: "LN-1023",
    amount: "₹8,25,000",
    date: "12 Jan 2026",
    mode: "IMPS",
    status: "Failed",
  },
];

const statusStyle = {
  Completed: "bg-green-500/15 text-green-400 border-green-500/30",
  Pending: "bg-yellow-500/15 text-yellow-400 border-yellow-500/30",
  Failed: "bg-red-500/15 text-red-400 border-red-500/30",
};

export default function DisbursementsPage() {
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-white">Disbursements</h1>
          <p className="text-sm text-slate-400">
            Track and manage loan fund disbursements
          </p>
        </div>

        <button className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-sm text-white hover:bg-indigo-500">
          <IndianRupee size={16} />
          New Disbursement
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
        {[
          { label: "Disbursed Today", value: "₹2.4 Cr" },
          { label: "Pending Disbursements", value: "18" },
          { label: "Completed This Month", value: "₹18.9 Cr" },
          { label: "Failed Transactions", value: "3" },
        ].map((item, i) => (
          <div
            key={i}
            className="rounded-2xl border border-slate-800 bg-linear-to-br from-slate-900 to-slate-950 p-5"
          >
            <p className="text-sm text-slate-400">{item.label}</p>
            <p className="mt-2 text-2xl font-semibold text-white">
              {item.value}
            </p>
          </div>
        ))}
      </div>

      {/* Disbursement Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60 backdrop-blur">
        <table className="w-full text-sm">
          <thead className="bg-slate-900 text-slate-400">
            <tr>
              <th className="px-5 py-4 text-left">Borrower</th>
              <th className="px-5 py-4 text-left">Loan ID</th>
              <th className="px-5 py-4 text-left">Amount</th>
              <th className="px-5 py-4 text-left">Date</th>
              <th className="px-5 py-4 text-left">Mode</th>
              <th className="px-5 py-4 text-left">Status</th>
              <th className="px-5 py-4 text-right">Actions</th>
            </tr>
          </thead>

          <tbody>
            {disbursements.map((d) => (
              <tr
                key={d.id}
                className="border-t border-slate-800 hover:bg-slate-800/40"
              >
                <td className="px-5 py-4 text-white">{d.borrower}</td>
                <td className="px-5 py-4 text-slate-300">{d.loanId}</td>
                <td className="px-5 py-4 text-slate-300">{d.amount}</td>
                <td className="px-5 py-4 text-slate-300">{d.date}</td>
                <td className="px-5 py-4 text-slate-300">{d.mode}</td>
                <td className="px-5 py-4">
                  <span
                    className={`rounded-full border px-3 py-1 text-xs font-medium ${
                      statusStyle[d.status]
                    }`}
                  >
                    {d.status}
                  </span>
                </td>
                <td className="px-5 py-4 text-right">
                  <div className="flex justify-end gap-2">
                    <button className="rounded-lg p-2 hover:bg-slate-800">
                      <Eye size={16} className="text-slate-400" />
                    </button>
                    <button className="rounded-lg p-2 hover:bg-slate-800">
                      <Download size={16} className="text-indigo-400" />
                    </button>
                    {d.status === "Pending" && (
                      <Clock size={16} className="text-yellow-400" />
                    )}
                    {d.status === "Completed" && (
                      <CheckCircle size={16} className="text-green-400" />
                    )}
                    {d.status === "Failed" && (
                      <XCircle size={16} className="text-red-400" />
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
