"use client";

import { useState } from "react";
import AgreementCard from "../components/AgreementCard";

export default function AgreementsPage() {
  const [tab, setTab] = useState("pending");

  const agreements = {
    pending: [],
    signed: [],
    expired: [],
  };

  return (
    <div className="min-h-screen bg-linear-to-b from-[#060B1F] to-[#030617] px-6 py-6 text-white">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-semibold">Agreements</h1>
        <p className="text-sm text-slate-400">
          Review, sign, and manage legal agreements
        </p>
      </div>

      {/* Tabs */}
      <div className="mb-6 flex gap-2 rounded-xl border border-white/10 bg-white/5 p-1">
        {["pending", "signed", "expired"].map((item) => (
          <button
            key={item}
            onClick={() => setTab(item)}
            className={`flex-1 rounded-lg px-4 py-2 text-sm font-medium transition ${
              tab === item
                ? "bg-teal-500 text-black"
                : "text-slate-300 hover:text-white"
            }`}
          >
            {item.charAt(0).toUpperCase() + item.slice(1)}
          </button>
        ))}
      </div>

      {/* Content */}
      {agreements[tab].length === 0 ? (
        <div className="flex h-[55vh] flex-col items-center justify-center text-center">
          <div className="mb-4 text-5xl">📝</div>
          <h2 className="text-lg font-medium">No {tab} agreements</h2>
          <p className="mt-1 max-w-md text-sm text-slate-400">
            {tab === "pending"
              ? "Agreements awaiting your signature will appear here."
              : tab === "signed"
              ? "Signed agreements are stored here for reference."
              : "Expired agreements are kept for audit history."}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {agreements[tab].map((agreement) => (
            <AgreementCard key={agreement.id} agreement={agreement} />
          ))}
        </div>
      )}
    </div>
  );
}
