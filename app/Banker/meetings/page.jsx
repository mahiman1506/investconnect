"use client";

import React from "react";
import {
  Calendar,
  Video,
  Clock,
  CheckCircle,
  XCircle,
  Users,
} from "lucide-react";

const meetings = [
  {
    id: "MT-301",
    borrower: "Aarav Industries",
    purpose: "Loan Discussion",
    date: "15 Jan 2026",
    time: "11:30 AM",
    type: "Video Call",
    status: "Upcoming",
  },
  {
    id: "MT-302",
    borrower: "Mehta Traders",
    purpose: "Document Verification",
    date: "13 Jan 2026",
    time: "03:00 PM",
    type: "In-Person",
    status: "Completed",
  },
  {
    id: "MT-303",
    borrower: "Riya Enterprises",
    purpose: "Risk Assessment",
    date: "12 Jan 2026",
    time: "10:00 AM",
    type: "Video Call",
    status: "Cancelled",
  },
];

const statusStyle = {
  Upcoming: "bg-indigo-500/15 text-indigo-400 border-indigo-500/30",
  Completed: "bg-green-500/15 text-green-400 border-green-500/30",
  Cancelled: "bg-red-500/15 text-red-400 border-red-500/30",
};

export default function MeetingsPage() {
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-white">Meetings</h1>
          <p className="text-sm text-slate-400">
            Manage borrower meetings and follow-ups
          </p>
        </div>

        <button className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-sm text-white hover:bg-indigo-500">
          <Calendar size={16} />
          Schedule Meeting
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          { label: "Upcoming Meetings", value: "12" },
          { label: "Completed Today", value: "5" },
          { label: "Cancelled", value: "2" },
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

      {/* Meetings Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60 backdrop-blur">
        <table className="w-full text-sm">
          <thead className="bg-slate-900 text-slate-400">
            <tr>
              <th className="px-5 py-4 text-left">Borrower</th>
              <th className="px-5 py-4 text-left">Purpose</th>
              <th className="px-5 py-4 text-left">Date & Time</th>
              <th className="px-5 py-4 text-left">Type</th>
              <th className="px-5 py-4 text-left">Status</th>
              <th className="px-5 py-4 text-right">Actions</th>
            </tr>
          </thead>

          <tbody>
            {meetings.map((m) => (
              <tr
                key={m.id}
                className="border-t border-slate-800 hover:bg-slate-800/40"
              >
                <td className="px-5 py-4 text-white">{m.borrower}</td>
                <td className="px-5 py-4 text-slate-300">{m.purpose}</td>
                <td className="px-5 py-4 text-slate-300">
                  <div className="flex items-center gap-2">
                    <Clock size={14} />
                    {m.date}, {m.time}
                  </div>
                </td>
                <td className="px-5 py-4 text-slate-300">
                  <div className="flex items-center gap-2">
                    {m.type === "Video Call" ? (
                      <Video size={14} />
                    ) : (
                      <Users size={14} />
                    )}
                    {m.type}
                  </div>
                </td>
                <td className="px-5 py-4">
                  <span
                    className={`rounded-full border px-3 py-1 text-xs font-medium ${
                      statusStyle[m.status]
                    }`}
                  >
                    {m.status}
                  </span>
                </td>
                <td className="px-5 py-4 text-right">
                  <div className="flex justify-end gap-2">
                    {m.status === "Upcoming" && (
                      <>
                        <button className="rounded-lg bg-indigo-600 px-3 py-1 text-xs text-white hover:bg-indigo-500">
                          Join
                        </button>
                        <button className="rounded-lg px-3 py-1 text-xs text-slate-300 hover:bg-slate-800">
                          Reschedule
                        </button>
                        <button className="rounded-lg p-2 hover:bg-slate-800">
                          <XCircle size={16} className="text-red-400" />
                        </button>
                      </>
                    )}
                    {m.status === "Completed" && (
                      <CheckCircle size={18} className="text-green-400" />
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
