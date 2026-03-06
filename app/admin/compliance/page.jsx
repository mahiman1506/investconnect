"use client";

import {
  ShieldCheck,
  AlertTriangle,
  FileText,
  MoreVertical,
} from "lucide-react";

const records = [
  {
    id: 1,
    name: "Rohit Sharma",
    role: "Investor",
    type: "KYC Verification",
    status: "Pending",
    risk: "Medium",
    date: "14 Feb 2024",
  },
  {
    id: 2,
    name: "Ananya Verma",
    role: "Founder",
    type: "AML Review",
    status: "Flagged",
    risk: "High",
    date: "13 Feb 2024",
  },
];

export default function CompliancePage() {
  return (
    <div className="p-6 space-y-6 text-white">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Compliance</h1>
          <p className="text-slate-400 text-sm">
            KYC, AML, and regulatory compliance management
          </p>
        </div>
        <button className="bg-emerald-500 hover:bg-emerald-600 text-black px-4 py-2 rounded-lg font-medium">
          Review Pending
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          {
            label: "Pending Reviews",
            value: "28",
            icon: AlertTriangle,
            color: "text-amber-400",
          },
          {
            label: "Verified Users",
            value: "1,248",
            icon: ShieldCheck,
            color: "text-emerald-400",
          },
          {
            label: "Flagged Accounts",
            value: "12",
            icon: AlertTriangle,
            color: "text-red-400",
          },
          {
            label: "Compliance Score",
            value: "92%",
            icon: FileText,
            color: "text-blue-400",
          },
        ].map((item, i) => (
          <div
            key={i}
            className="bg-[#0B1228]/70 border border-white/10 rounded-xl p-4"
          >
            <div className="flex items-center justify-between">
              <p className="text-slate-400 text-sm">{item.label}</p>
              <item.icon className={`${item.color}`} size={18} />
            </div>
            <h3 className="text-xl font-semibold mt-2">{item.value}</h3>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-4 border-b border-white/10 text-sm">
        {["KYC Verification", "AML Alerts", "Documents", "Audit Logs"].map(
          (tab, idx) => (
            <button
              key={idx}
              className={`pb-3 ${
                idx === 0
                  ? "text-emerald-400 border-b-2 border-emerald-400"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {tab}
            </button>
          )
        )}
      </div>

      {/* Compliance Table */}
      <div className="bg-[#0B1228]/70 border border-white/10 rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-black/30 text-slate-400">
            <tr>
              <th className="px-6 py-4 text-left">User</th>
              <th>Role</th>
              <th>Verification Type</th>
              <th>Status</th>
              <th>Risk</th>
              <th>Submitted</th>
              <th className="px-6 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {records.map((rec) => (
              <tr
                key={rec.id}
                className="border-t border-white/5 hover:bg-white/5 transition"
              >
                <td className="px-6 py-4 font-medium">{rec.name}</td>
                <td>{rec.role}</td>
                <td>{rec.type}</td>
                <td>
                  <span
                    className={`px-2 py-1 rounded-md text-xs font-medium ${
                      rec.status === "Pending"
                        ? "bg-amber-500/20 text-amber-400"
                        : "bg-red-500/20 text-red-400"
                    }`}
                  >
                    {rec.status}
                  </span>
                </td>
                <td>
                  <span
                    className={`text-xs font-medium ${
                      rec.risk === "High" ? "text-red-400" : "text-amber-400"
                    }`}
                  >
                    {rec.risk}
                  </span>
                </td>
                <td className="text-slate-400">{rec.date}</td>
                <td className="px-6 text-right">
                  <button className="p-2 hover:bg-white/10 rounded-lg">
                    <MoreVertical size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-white/10 text-sm text-slate-400">
          Showing 1–10 of 84 compliance records
        </div>
      </div>
    </div>
  );
}
