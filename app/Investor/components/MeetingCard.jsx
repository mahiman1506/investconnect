import { Video, Clock, FileText } from "lucide-react";

export default function MeetingCard({ meeting }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-teal-400/40">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        {/* Left */}
        <div>
          <h3 className="text-lg font-semibold">FinEdge Technologies</h3>
          <p className="text-xs text-slate-400">
            With Amit Sharma • Founder & CEO
          </p>

          <div className="mt-3 flex flex-wrap gap-6 text-sm">
            <div className="flex items-center gap-2">
              <Clock size={16} className="text-slate-400" />
              <span>10 Jan, 11:30 AM</span>
            </div>

            <div className="flex items-center gap-2">
              <Video size={16} className="text-slate-400" />
              <span>Google Meet</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap gap-2">
          <button className="flex items-center gap-2 rounded-lg bg-teal-500 px-4 py-2 text-sm font-medium text-black hover:bg-teal-400">
            <Video size={16} />
            Join Call
          </button>

          <button className="flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2 text-sm hover:border-teal-400">
            <FileText size={16} />
            Notes
          </button>
        </div>
      </div>
    </div>
  );
}
