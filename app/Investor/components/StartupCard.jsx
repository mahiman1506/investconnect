import { Bookmark, ExternalLink, DollarSign } from "lucide-react";
import Link from "next/link";

export default function StartupCard({ startup, onInvest, onShortlist }) {
  const {
    id,
    startupName = "Startup Name",
    industry = "Technology",
    stage = "Seed",
    pitchSummary = "No description available",
    investmentAmount = "0",
    revenue = "0",
    foundedYear = "2024",
    teamSize = "Unknown",
  } = startup;

  return (
    <div className="group rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-teal-400/40 hover:shadow-lg hover:shadow-teal-500/10">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-lg font-semibold line-clamp-1">{startupName}</h3>
          <p className="text-xs text-slate-400">
            {industry} • {stage}
          </p>
        </div>
        <button
          onClick={() => onShortlist && onShortlist(id)}
          className="text-slate-400 hover:text-teal-400 transition"
          title="Add to shortlist"
        >
          <Bookmark size={18} />
        </button>
      </div>

      {/* Metrics */}
      <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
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

      {/* Description */}
      <p className="mt-4 text-sm text-slate-300 line-clamp-2">{pitchSummary}</p>

      {/* Actions */}
      <div className="mt-5 flex gap-3">
        <Link href={`/Investor/discover/${id}`} className="flex-1">
          <button className="w-full rounded-lg bg-teal-500 px-4 py-2 text-sm font-medium text-black hover:bg-teal-400 transition flex items-center justify-center gap-2">
            <ExternalLink size={16} />
            View Details
          </button>
        </Link>
        <button
          onClick={() => onInvest && onInvest(startup)}
          className="rounded-lg border border-teal-400/50 px-4 py-2 text-sm text-teal-400 hover:bg-teal-400/10 transition flex items-center gap-2"
          title="Invest in this startup"
        >
          <DollarSign size={16} />
          Invest
        </button>
      </div>
    </div>
  );
}
