import { Trash2, ExternalLink, Calendar } from "lucide-react";
import Link from "next/link";

export default function ShortlistedCard({ startup, onRemove }) {
  const {
    id,
    startupId,
    startupName = "Startup Name",
    industry = "Technology",
    stage = "Seed",
    pitchSummary = "No description available",
    investmentAmount = "0",
    revenue = "0",
    foundedYear = "2024",
    teamSize = "Unknown",
  } = startup;

  const handleRemove = () => {
    if (onRemove) {
      onRemove(startupId || id);
    }
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-teal-400/40">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex-1">
          <h3 className="text-lg font-semibold">{startupName}</h3>
          <p className="text-xs text-slate-400">
            {industry} • {stage}
          </p>

          <p className="mt-2 max-w-2xl text-sm text-slate-300 line-clamp-2">
            {pitchSummary}
          </p>

          <div className="mt-3 flex flex-wrap gap-6 text-sm">
            <div>
              <p className="text-slate-400">Seeking</p>
              <p className="font-medium text-teal-400">₹{investmentAmount}</p>
            </div>
            <div>
              <p className="text-slate-400">Founded</p>
              <p className="font-medium">{foundedYear}</p>
            </div>
            <div>
              <p className="text-slate-400">Revenue</p>
              <p className="font-medium">₹{revenue}</p>
            </div>
            <div>
              <p className="text-slate-400">Team Size</p>
              <p className="font-medium">{teamSize}</p>
            </div>
          </div>
        </div>

        <div className="flex shrink-0 flex-wrap gap-2 lg:flex-col">
          <Link href={`/Investor/discover/${startupId || id}`}>
            <button className="flex items-center gap-2 rounded-lg bg-teal-500 px-4 py-2 text-sm font-medium text-black hover:bg-teal-400">
              <ExternalLink size={16} />
              View Details
            </button>
          </Link>

          <button className="flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2 text-sm hover:border-teal-400">
            <Calendar size={16} />
            Schedule
          </button>

          <button
            onClick={handleRemove}
            className="flex items-center gap-2 rounded-lg border border-red-500/30 px-4 py-2 text-sm text-red-400 hover:bg-red-500/10"
          >
            <Trash2 size={16} />
            Remove
          </button>
        </div>
      </div>
    </div>
  );
}
