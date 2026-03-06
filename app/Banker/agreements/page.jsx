"use client";

import React from "react";
import {
  FileText,
  Download,
  Eye,
  CheckCircle,
  Clock,
  XCircle,
  PenTool,
} from "lucide-react";

const agreements = [
  {
    id: "AG-501",
    borrower: "Aarav Industries",
    loanId: "LN-1021",
    type: "Loan Agreement",
    signedOn: "14 Jan 2026",
    status: "Signed",
  },
  {
    id: "AG-502",
    borrower: "Mehta Traders",
    loanId: "LN-1022",
    type: "Sanction Letter",
    signedOn: "-",
    status: "Pending Signature",
  },
  {
    id: "AG-503",
    borrower: "Riya Enterprises",
    loanId: "LN-1023",
    type: "Security Agreement",
    signedOn: "-",
    status: "Rejected",
  },
];

const statusStyle = {
  Signed: "bg-green-500/15 text-green-400 border-green-500/30",
  "Pending Signature": "bg-yellow-500/15 text-yellow-400 border-yellow-500/30",
  Rejected: "bg-red-500/15 text-red-400 border-red-500/30",
};

export default function AgreementsPage() {
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-white">Agreements</h1>
          <p className="text-sm text-slate-400">
            Review, sign, and manage legal loan agreements
          </p>
        </div>

        <button className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-sm text-white hover:bg-indigo-500">
          <FileText size={16} />
          Upload Agreement
        </button>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
        {[
          { label: "Total Agreements", value: "246" },
          { label: "Signed", value: "198" },
          { label: "Pending Signatures", value: "34" },
          { label: "Rejected", value: "14" },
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

      {/* Agreements Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60 backdrop-blur">
        <table className="w-full text-sm">
          <thead className="bg-slate-900 text-slate-400">
            <tr>
              <th className="px-5 py-4 text-left">Borrower</th>
              <th className="px-5 py-4 text-left">Loan ID</th>
              <th className="px-5 py-4 text-left">Agreement Type</th>
              <th className="px-5 py-4 text-left">Signed On</th>
              <th className="px-5 py-4 text-left">Status</th>
              <th className="px-5 py-4 text-right">Actions</th>
            </tr>
          </thead>

          <tbody>
            {agreements.map((a) => (
              <tr
                key={a.id}
                className="border-t border-slate-800 hover:bg-slate-800/40"
              >
                <td className="px-5 py-4 text-white">{a.borrower}</td>
                <td className="px-5 py-4 text-slate-300">{a.loanId}</td>
                <td className="px-5 py-4 text-slate-300">{a.type}</td>
                <td className="px-5 py-4 text-slate-300">{a.signedOn}</td>
                <td className="px-5 py-4">
                  <span
                    className={`rounded-full border px-3 py-1 text-xs font-medium ${
                      statusStyle[a.status]
                    }`}
                  >
                    {a.status}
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

                    {a.status === "Pending Signature" && (
                      <PenTool size={16} className="text-yellow-400" />
                    )}

                    {a.status === "Signed" && (
                      <CheckCircle size={16} className="text-green-400" />
                    )}

                    {a.status === "Rejected" && (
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
