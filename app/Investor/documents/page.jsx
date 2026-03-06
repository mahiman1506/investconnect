"use client";

import DocumentCard from "../components/DocumentCard";

export default function DocumentsPage() {
  const documents = []; // replace with API data

  return (
    <div className="min-h-screen bg-linear-to-b from-[#060B1F] to-[#030617] px-6 py-6 text-white">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Documents</h1>
          <p className="text-sm text-slate-400">
            Access and manage all your investment-related documents
          </p>
        </div>

        <button className="rounded-lg bg-teal-500 px-4 py-2 text-sm font-medium text-black hover:bg-teal-400">
          Upload Document
        </button>
      </div>

      {/* Filters */}
      <div className="mb-6 rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
        <div className="flex flex-wrap gap-3">
          <select className="filter-select">
            <option>Document Type</option>
            <option>Pitch Deck</option>
            <option>Financials</option>
            <option>Legal</option>
            <option>Reports</option>
          </select>

          <select className="filter-select">
            <option>Startup</option>
            <option>FinEdge Technologies</option>
            <option>HealthSync</option>
          </select>

          <select className="filter-select">
            <option>Status</option>
            <option>Verified</option>
            <option>Pending</option>
          </select>
        </div>
      </div>

      {/* Content */}
      {documents.length === 0 ? (
        <div className="flex h-[55vh] flex-col items-center justify-center text-center">
          <div className="mb-4 text-5xl">📄</div>
          <h2 className="text-lg font-medium">No documents found</h2>
          <p className="mt-1 max-w-md text-sm text-slate-400">
            Documents shared by startups and legal agreements will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {documents.map((doc) => (
            <DocumentCard key={doc.id} doc={doc} />
          ))}
        </div>
      )}
    </div>
  );
}
