"use client";

import { useState } from "react";
import MeetingCard from "../components/MeetingCard";

export default function MeetingsPage() {
  const [tab, setTab] = useState("upcoming");

  const meetings = {
    upcoming: [],
    past: [],
  };

  return (
    <div className="min-h-screen bg-linear-to-b from-[#060B1F] to-[#030617] px-6 py-6 text-white">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Meetings</h1>
          <p className="text-sm text-slate-400">
            Scheduled calls with founders and startups
          </p>
        </div>

        <button className="rounded-lg bg-teal-500 px-4 py-2 text-sm font-medium text-black hover:bg-teal-400">
          + Schedule Meeting
        </button>
      </div>

      {/* Tabs */}
      <div className="mb-6 flex gap-2 rounded-xl border border-white/10 bg-white/5 p-1">
        {["upcoming", "past"].map((item) => (
          <button
            key={item}
            onClick={() => setTab(item)}
            className={`flex-1 rounded-lg px-4 py-2 text-sm font-medium transition ${
              tab === item
                ? "bg-teal-500 text-black"
                : "text-slate-300 hover:text-white"
            }`}
          >
            {item === "upcoming" ? "Upcoming" : "Past"}
          </button>
        ))}
      </div>

      {/* Content */}
      {meetings[tab].length === 0 ? (
        <div className="flex h-[55vh] flex-col items-center justify-center text-center">
          <div className="mb-4 text-5xl">📅</div>
          <h2 className="text-lg font-medium">No {tab} meetings</h2>
          <p className="mt-1 max-w-md text-sm text-slate-400">
            {tab === "upcoming"
              ? "Schedule meetings with founders to discuss opportunities."
              : "Past meetings will appear here for reference."}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {meetings[tab].map((meeting) => (
            <MeetingCard key={meeting.id} meeting={meeting} />
          ))}
        </div>
      )}
    </div>
  );
}
