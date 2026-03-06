"use client";

import { useEffect, useState } from "react";

export default function MaintenanceSettings() {
  const [enabled, setEnabled] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("/api/settings/maintenance")
      .then((res) => res.json())
      .then((data) => {
        setEnabled(data.enabled);
        setMessage(data.message);
      });
  }, []);

  const save = async (value) => {
    setEnabled(value);

    await fetch("/api/settings/maintenance", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ enabled: value, message }),
    });
  };

  return (
    <div className="bg-[#0B1228]/70 border border-white/10 rounded-xl p-6 text-white space-y-4">
      <h2 className="text-lg font-semibold">Maintenance Mode</h2>

      <div className="flex items-center justify-between border border-white/10 rounded-lg p-4">
        <div>
          <p className="font-medium">Maintenance Mode</p>
          <p className="text-xs text-slate-400">
            Temporarily disable platform access
          </p>
        </div>

        <input
          type="checkbox"
          checked={enabled}
          onChange={(e) => save(e.target.checked)}
          className="h-5 w-5 accent-emerald-500"
        />
      </div>

      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Maintenance message shown to users"
        className="w-full bg-transparent border border-white/10 rounded-lg p-3 text-sm"
      />
    </div>
  );
}
