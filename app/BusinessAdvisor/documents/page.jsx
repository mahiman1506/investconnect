"use client";

import {
  Search,
  Filter,
  Upload,
  FileText,
  FileCheck,
  Folder,
  ArrowUpRight,
  Download,
} from "lucide-react";

const documents = [
  {
    title: "Pitch Deck v3",
    startup: "PayFlow",
    client: "Rahul Mehta",
    type: "Pitch Deck",
    updated: "2 days ago",
    status: "Reviewed",
  },
  {
    title: "Financial Projections",
    startup: "HealthBridge",
    client: "Ananya Singh",
    type: "Finance",
    updated: "1 week ago",
    status: "Pending",
  },
  {
    title: "Product Roadmap",
    startup: "EduStack",
    client: "Vikram Rao",
    type: "Strategy",
    updated: "3 weeks ago",
    status: "Reviewed",
  },
];

export default function DocumentsPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-white">Documents</h1>
          <p className="text-slate-400 text-sm">
            Manage and review advisory documents
          </p>
        </div>

        <button className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-sm text-white hover:bg-indigo-500">
          <Upload className="h-4 w-4" />
          Upload Document
        </button>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col lg:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            placeholder="Search documents, startups, clients..."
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
          { label: "Total Documents", value: "124", icon: Folder },
          { label: "Pending Review", value: "9", icon: FileText },
          { label: "Reviewed", value: "115", icon: FileCheck },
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

      {/* Documents Table */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900 overflow-hidden">
        <div className="p-6 border-b border-slate-800">
          <h2 className="text-lg font-semibold text-white">Document Library</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-800/40 text-slate-400">
              <tr>
                <th className="text-left px-6 py-3">Document</th>
                <th className="text-left px-6 py-3">Startup</th>
                <th className="text-left px-6 py-3">Client</th>
                <th className="text-left px-6 py-3">Type</th>
                <th className="text-left px-6 py-3">Last Updated</th>
                <th className="text-left px-6 py-3">Status</th>
                <th className="px-6 py-3"></th>
              </tr>
            </thead>

            <tbody>
              {documents.map((doc, i) => (
                <tr
                  key={i}
                  className="border-t border-slate-800 hover:bg-slate-800/40"
                >
                  <td className="px-6 py-4 text-white font-medium">
                    {doc.title}
                  </td>
                  <td className="px-6 py-4 text-slate-300">{doc.startup}</td>
                  <td className="px-6 py-4 text-slate-400">{doc.client}</td>
                  <td className="px-6 py-4 text-slate-300">{doc.type}</td>
                  <td className="px-6 py-4 text-slate-400">{doc.updated}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs ${
                        doc.status === "Reviewed"
                          ? "bg-emerald-500/10 text-emerald-400"
                          : "bg-amber-500/10 text-amber-400"
                      }`}
                    >
                      {doc.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right flex items-center justify-end gap-3">
                    <button className="text-slate-400 hover:text-white">
                      <Download className="h-4 w-4" />
                    </button>
                    <button className="text-indigo-400 hover:text-indigo-300">
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
