"use client";

import React from "react";

export default function Page() {
  return (
    <main className="overflow-y-auto">
      <section className="p-10 bg-slate-950 min-h-screen space-y-8 text-white">
        <div className="rounded-2xl p-6 ">
          <h2 className="text-xl font-bold">At a Glance</h2>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mt-4">
            <div className="border border-slate-700 rounded-xl p-4 bg-slate-900">
              <h3 className="text-xs text-slate-400">Startups</h3>
              <p className="text-lg font-semibold">24</p>
            </div>

            <div className="border border-slate-700 rounded-xl p-4 bg-slate-900">
              <h3 className="text-xs text-slate-400">Shortlisted</h3>
              <p className="text-lg font-semibold">6</p>
            </div>

            <div className="border border-slate-700 rounded-xl p-4 bg-slate-900">
              <h3 className="text-xs text-slate-400">Meetings</h3>
              <p className="text-lg font-semibold">2</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="border border-slate-800 rounded-2xl p-6 bg-slate-900">
            <h2 className="text-lg font-bold mb-4">Recommended Startups</h2>
            <p className="text-sm text-slate-400">
              Startup recommendations based on your preferences
            </p>
          </div>

          <div className="border border-slate-800 rounded-2xl p-6 bg-slate-900">
            <h2 className="text-lg font-bold mb-4">Upcoming Meetings</h2>
            <p className="text-sm text-slate-400">
              Scheduled conversations with entrepreneurs
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
