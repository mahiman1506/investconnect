"use client";

import React from "react";
import { Search, Filter, Eye, MessageCircle, ShieldAlert } from "lucide-react";

const borrowers = [
  {
    id: "BR-201",
    name: "Aarav Industries",
    email: "contact@aarav.co",
    activeLoans: 2,
    totalExposure: "₹42,00,000",
    risk: "Low",
    status: "Active",
  },
  {
    id: "BR-202",
    name: "Mehta Traders",
    email: "info@mehtatraders.in",
    activeLoans: 1,
    totalExposure: "₹18,50,000",
    risk: "Medium",
    status: "Active",
  },
  {
    id: "BR-203",
    name: "Riya Enterprises",
    email: "admin@riyaenterprises.com",
    activeLoans: 3,
    totalExposure: "₹55,00,000",
    risk: "High",
    status: "Flagged",
  },
];

const riskStyle = {
  Low: "bg-green-500/15 text-green-400 border-green-500/30",
  Medium: "bg-yellow-500/15 text-yellow-400 border-yellow-500/30",
  High: "bg-red-500/15 text-red-400 border-red-500/30",
};

export default function BorrowersPage() {
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-white">Borrowers</h1>
          <p className="text-sm text-slate-400">
            Monitor borrower profiles and loan exposure
          </p>
        </div>

        <div className="flex gap-3">
          <button className="flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-sm text-slate-300 hover:bg-slate-800">
            <Filter size={16} />
            Filters
          </button>
          <button className="rounded-xl bg-indigo-600 px-4 py-2 text-sm text-white hover:bg-indigo-500">
            Add Borrower
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
        {[
          { label: "Total Borrowers", value: "356" },
          { label: "Active Borrowers", value: "312" },
          { label: "Flagged Accounts", value: "18" },
          { label: "Total Exposure", value: "₹18.4 Cr" },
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

      {/* Search */}
      <div className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-3">
        <Search size={18} className="text-slate-400" />
        <input
          placeholder="Search borrower name, email, ID..."
          className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
        />
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60 backdrop-blur">
        <table className="w-full text-sm">
          <thead className="bg-slate-900 text-slate-400">
            <tr>
              <th className="px-5 py-4 text-left">Borrower</th>
              <th className="px-5 py-4 text-left">Active Loans</th>
              <th className="px-5 py-4 text-left">Total Exposure</th>
              <th className="px-5 py-4 text-left">Risk</th>
              <th className="px-5 py-4 text-left">Status</th>
              <th className="px-5 py-4 text-right">Actions</th>
            </tr>
          </thead>

          <tbody>
            {borrowers.map((b) => (
              <tr
                key={b.id}
                className="border-t border-slate-800 hover:bg-slate-800/40"
              >
                <td className="px-5 py-4">
                  <div>
                    <p className="font-medium text-white">{b.name}</p>
                    <p className="text-xs text-slate-400">{b.email}</p>
                  </div>
                </td>
                <td className="px-5 py-4 text-slate-300">{b.activeLoans}</td>
                <td className="px-5 py-4 text-slate-300">{b.totalExposure}</td>
                <td className="px-5 py-4">
                  <span
                    className={`rounded-full border px-3 py-1 text-xs font-medium ${
                      riskStyle[b.risk]
                    }`}
                  >
                    {b.risk} Risk
                  </span>
                </td>
                <td className="px-5 py-4 text-slate-300">{b.status}</td>
                <td className="px-5 py-4 text-right">
                  <div className="flex justify-end gap-2">
                    <button className="rounded-lg p-2 hover:bg-slate-800">
                      <Eye size={16} className="text-slate-400" />
                    </button>
                    <button className="rounded-lg p-2 hover:bg-slate-800">
                      <MessageCircle size={16} className="text-indigo-400" />
                    </button>
                    <button className="rounded-lg p-2 hover:bg-slate-800">
                      <ShieldAlert size={16} className="text-red-400" />
                    </button>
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
