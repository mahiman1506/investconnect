import { Calendar, MessageSquare } from "lucide-react";

export default function EntrepreneurCard({ founder }) {
  // Initials from profile name
  const initials = founder?.name
    ? founder.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "U";

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-teal-400/40 hover:shadow-lg hover:shadow-teal-500/10">
      {/* Header */}
      <div className="flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-teal-500 text-lg font-semibold text-black">
          {initials}
        </div>

        <div>
          <h3 className="text-lg font-semibold">
            {founder?.name || "Unknown Founder"}
          </h3>
          <p className="text-xs text-slate-400">
            Founder • {founder?.industry || "—"}
          </p>
        </div>
      </div>

      {/* Experience */}
      <div className="mt-4 text-sm">
        <p className="text-slate-400">Experience</p>
        <p className="font-medium">
          {founder?.previousCompany || "—"}
          {founder?.experience && ` • ${founder.experience}`}
        </p>
      </div>

      {/* Startup */}
      <div className="mt-3 text-sm">
        <p className="text-slate-400">Current Startup</p>
        <p className="font-medium text-teal-400">
          {founder?.startupName || "—"}
          {founder?.fundingStage && ` (${founder.fundingStage})`}
        </p>
      </div>

      {/* Metrics */}
      <div className="mt-4 flex flex-wrap gap-6 text-sm">
        <div>
          <p className="text-slate-400">Location</p>
          <p className="font-medium">{founder?.location || "—"}</p>
        </div>

        <div>
          <p className="text-slate-400">Fundraising</p>
          <p
            className={`font-medium ${
              founder?.fundraisingStatus === "Active"
                ? "text-green-400"
                : "text-slate-300"
            }`}
          >
            {founder?.fundraisingStatus || "—"}
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="mt-5 flex gap-3">
        <button
          className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-teal-500 px-4 py-2 text-sm font-medium text-black hover:bg-teal-400"
          onClick={() =>
            console.log("Schedule call with entrepreneur:", founder?.id)
          }
        >
          <Calendar size={16} />
          Schedule Call
        </button>

        <button
          className="flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2 text-sm hover:border-teal-400"
          onClick={() => console.log("Message entrepreneur:", founder?.id)}
        >
          <MessageSquare size={16} />
          Message
        </button>
      </div>
    </div>
  );
}
