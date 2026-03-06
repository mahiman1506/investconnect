"use client";

import { X } from "lucide-react";

export default function ContactSupportPage({ onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      {/* Modal */}
      <div className="w-full max-w-md rounded-xl bg-[#0B1025] p-6 text-white shadow-xl">
        {/* Header */}
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Contact Support</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <form className="space-y-4">
          <div>
            <label className="text-xs text-slate-400">Subject</label>
            <input
              type="text"
              placeholder="Enter subject"
              className="mt-1 w-full rounded-lg border border-white/10 bg-[#060B1F] px-3 py-2 text-sm text-white outline-none focus:ring-1 focus:ring-teal-400"
            />
          </div>

          <div>
            <label className="text-xs text-slate-400">Message</label>
            <textarea
              rows={4}
              placeholder="Describe your issue"
              className="mt-1 w-full rounded-lg border border-white/10 bg-[#060B1F] px-3 py-2 text-sm text-white outline-none focus:ring-1 focus:ring-teal-400"
            />
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-white/10 px-4 py-2 text-sm hover:border-teal-400"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-teal-500 px-4 py-2 text-sm font-medium text-black hover:bg-teal-400"
            >
              Send Message
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
