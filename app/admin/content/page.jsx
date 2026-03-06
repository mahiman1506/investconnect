"use client";

import { Search, Plus, MoreVertical, FileText } from "lucide-react";

const contents = [
  {
    id: 1,
    title: "About InvestConnect",
    category: "Pages",
    status: "Published",
    author: "Admin",
    updated: "10 Feb 2024",
    visibility: "Public",
  },
  {
    id: 2,
    title: "Investor KYC Guidelines",
    category: "Legal",
    status: "Draft",
    author: "Compliance Team",
    updated: "12 Feb 2024",
    visibility: "Internal",
  },
];

export default function ContentPage() {
  return (
    <div className="p-6 space-y-6 text-white">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Content</h1>
          <p className="text-slate-400 text-sm">
            Manage pages, announcements, FAQs, and legal content
          </p>
        </div>
        <button className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-black px-4 py-2 rounded-lg font-medium">
          <Plus size={18} />
          Create Content
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: "Total Content", value: "86" },
          { label: "Published", value: "58" },
          { label: "Drafts", value: "21" },
          { label: "Scheduled", value: "7" },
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

      {/* Tabs */}
      <div className="flex gap-4 border-b border-white/10 text-sm">
        {["Pages", "Announcements", "FAQs", "Blogs", "Legal"].map(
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

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-4 bg-[#0B1228]/70 border border-white/10 rounded-xl p-4">
        <div className="relative flex-1">
          <Search
            className="absolute left-3 top-2.5 text-slate-400"
            size={18}
          />
          <input
            placeholder="Search content by title, slug, author..."
            className="w-full bg-transparent border border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-emerald-500"
          />
        </div>

        <select className="bg-transparent border border-white/10 rounded-lg px-3 py-2 text-sm">
          <option>All Status</option>
          <option>Published</option>
          <option>Draft</option>
          <option>Scheduled</option>
        </select>

        <select className="bg-transparent border border-white/10 rounded-lg px-3 py-2 text-sm">
          <option>All Categories</option>
          <option>Pages</option>
          <option>Announcements</option>
          <option>FAQs</option>
          <option>Blogs</option>
          <option>Legal</option>
        </select>
      </div>

      {/* Content Table */}
      <div className="bg-[#0B1228]/70 border border-white/10 rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-black/30 text-slate-400">
            <tr>
              <th className="px-6 py-4 text-left">Title</th>
              <th>Category</th>
              <th>Status</th>
              <th>Author</th>
              <th>Updated</th>
              <th>Visibility</th>
              <th className="px-6 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {contents.map((c) => (
              <tr
                key={c.id}
                className="border-t border-white/5 hover:bg-white/5 transition"
              >
                <td className="px-6 py-4 flex items-center gap-2">
                  <FileText size={16} className="text-slate-400" />
                  <span className="font-medium">{c.title}</span>
                </td>
                <td>{c.category}</td>
                <td>
                  <span
                    className={`px-2 py-1 rounded-md text-xs font-medium ${
                      c.status === "Published"
                        ? "bg-emerald-500/20 text-emerald-400"
                        : c.status === "Draft"
                        ? "bg-amber-500/20 text-amber-400"
                        : "bg-blue-500/20 text-blue-400"
                    }`}
                  >
                    {c.status}
                  </span>
                </td>
                <td>{c.author}</td>
                <td className="text-slate-400">{c.updated}</td>
                <td>{c.visibility}</td>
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
          Showing 1–10 of 86 content items
        </div>
      </div>
    </div>
  );
}
