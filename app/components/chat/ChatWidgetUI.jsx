"use client";

import { X, Send } from "lucide-react";

export default function ChatWidgetUI({ onClose }) {
  return (
    <div className="fixed bottom-6 right-6 z-50 w-96 rounded-2xl border border-slate-800 bg-slate-900 shadow-2xl">
      {/* Header */}
      <div className="flex items-center justify-between rounded-t-2xl border-b border-slate-800 px-4 py-3">
        <div>
          <h3 className="text-sm font-medium text-white">Live Support</h3>
          <p className="text-xs text-green-400">Online</p>
        </div>
        <button onClick={onClose}>
          <X size={18} className="text-slate-400 hover:text-white" />
        </button>
      </div>

      {/* Messages */}
      <div className="h-72 space-y-3 overflow-y-auto p-4 text-sm">
        {/* Support message */}
        <div className="max-w-[75%] rounded-xl bg-slate-800 px-3 py-2 text-slate-200">
          Hello 👋 How can we help you today?
        </div>

        {/* User message */}
        <div className="ml-auto max-w-[75%] rounded-xl bg-indigo-600 px-3 py-2 text-white">
          I need help regarding my loan.
        </div>

        {/* Support message */}
        <div className="max-w-[75%] rounded-xl bg-slate-800 px-3 py-2 text-slate-200">
          Sure, please share your Loan ID.
        </div>
      </div>

      {/* Input */}
      <div className="flex items-center gap-2 border-t border-slate-800 p-3">
        <input
          placeholder="Type your message..."
          className="flex-1 rounded-lg bg-slate-800 px-3 py-2 text-sm text-white outline-none placeholder:text-slate-500"
        />
        <button className="rounded-lg bg-indigo-600 p-2 hover:bg-indigo-500">
          <Send size={16} className="text-white" />
        </button>
      </div>
    </div>
  );
}
