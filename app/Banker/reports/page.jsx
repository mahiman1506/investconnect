"use client";

import React from "react";
import {
  BarChart3,
  Download,
  FileSpreadsheet,
  FileText,
  TrendingUp,
} from "lucide-react";

const reports = [
  {
    title: "Loan Performance Report",
    description: "Approval rate, defaults, and active loans",
    type: "Financial",
    format: "PDF",
    icon: BarChart3,
  },
  {
    title: "Disbursement Summary",
    description: "Daily, monthly & yearly disbursement analysis",
    type: "Finance",
    format: "Excel",
    icon: TrendingUp,
  },
  {
    title: "Borrower Risk Analysis",
    description: "Risk scoring and flagged borrower data",
    type: "Risk",
    format: "PDF",
    icon: FileText,
  },
  {
    title: "Compliance & Audit Logs",
    description: "Complete audit trail for regulators",
    type: "Compliance",
    format: "Excel",
    icon: FileSpreadsheet,
  },
];

export default function ReportsPage() {
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-white">
            Reports & Analytics
          </h1>
          <p className="text-sm text-slate-400">
            View, analyze, and export banker reports
          </p>
        </div>

        <button className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-sm text-white hover:bg-indigo-500">
          <Download size={16} />
          Export All
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
        {[
          { label: "Total Loans", value: "1,284" },
          { label: "Total Disbursed", value: "₹128.6 Cr" },
          { label: "Active Borrowers", value: "842" },
          { label: "Default Rate", value: "2.4%" },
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

      {/* Reports Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {reports.map((r, i) => {
          const Icon = r.icon;
          return (
            <div
              key={i}
              className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 hover:bg-slate-800/40 transition"
            >
              <div className="flex items-start justify-between">
                <div className="flex gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/15">
                    <Icon size={22} className="text-indigo-400" />
                  </div>
                  <div>
                    <h3 className="font-medium text-white">{r.title}</h3>
                    <p className="mt-1 text-sm text-slate-400">
                      {r.description}
                    </p>
                  </div>
                </div>

                <span className="rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-300">
                  {r.format}
                </span>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <span className="text-xs text-slate-500">
                  Category: {r.type}
                </span>
                <button className="flex items-center gap-2 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs text-white hover:bg-indigo-500">
                  <Download size={14} />
                  Download
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
