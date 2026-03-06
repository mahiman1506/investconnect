"use client";

import { BookOpen, Search, ChevronRight } from "lucide-react";

const categories = [
  {
    title: "Getting Started",
    articles: [
      "Dashboard Overview",
      "Managing Loan Requests",
      "Borrower Profiles",
    ],
  },
  {
    title: "Loans & Disbursements",
    articles: [
      "Loan Approval Flow",
      "Disbursement Process",
      "Failed Transactions",
    ],
  },
  {
    title: "Agreements & Compliance",
    articles: [
      "Signing Agreements",
      "Audit & Compliance",
      "Legal Verification",
    ],
  },
];

export default function KnowledgeBase() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-xl font-semibold text-white">Knowledge Base</h1>
        <p className="text-sm text-slate-400">
          Guides, documentation, and step-by-step tutorials
        </p>
      </div>

      {/* Search */}
      <div className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-3">
        <Search size={18} className="text-slate-400" />
        <input
          placeholder="Search articles..."
          className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
        />
      </div>

      {/* Categories */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {categories.map((cat, i) => (
          <div
            key={i}
            className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 hover:bg-slate-800/40 transition"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/15">
                <BookOpen size={18} className="text-indigo-400" />
              </div>
              <h3 className="font-medium text-white">{cat.title}</h3>
            </div>

            <ul className="mt-4 space-y-2 text-sm text-slate-300">
              {cat.articles.map((a, idx) => (
                <li
                  key={idx}
                  className="flex items-center justify-between cursor-pointer hover:text-indigo-400"
                >
                  {a}
                  <ChevronRight size={14} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
