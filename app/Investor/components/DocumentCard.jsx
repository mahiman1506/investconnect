import { Download, Eye, FileText } from "lucide-react";

export default function DocumentCard() {
  return (
    <div className="rounded-xl border border-white/10 bg-white/5 p-4 transition hover:border-teal-400/40">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        {/* Left */}
        <div className="flex items-center gap-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-teal-500/10 text-teal-400">
            <FileText size={18} />
          </div>

          <div>
            <h3 className="text-sm font-medium">
              Pitch Deck – FinEdge Technologies
            </h3>
            <p className="text-xs text-slate-400">
              Uploaded on 12 Jan 2025 • PDF • 4.2 MB
            </p>
          </div>
        </div>

        {/* Middle */}
        <div className="flex gap-6 text-sm">
          <div>
            <p className="text-slate-400">Type</p>
            <p className="font-medium">Pitch Deck</p>
          </div>

          <div>
            <p className="text-slate-400">Status</p>
            <p className="font-medium text-green-400">Verified</p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <button className="flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-sm hover:border-teal-400">
            <Eye size={16} />
            Preview
          </button>

          <button className="flex items-center gap-2 rounded-lg bg-teal-500 px-3 py-2 text-sm font-medium text-black hover:bg-teal-400">
            <Download size={16} />
            Download
          </button>
        </div>
      </div>
    </div>
  );
}
