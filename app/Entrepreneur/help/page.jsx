import { HelpCircle, Landmark, Users } from "lucide-react";

export default function Page() {
  return (
    <section className="p-6 md:p-10 space-y-6 bg-slate-950 text-white min-h-screen">
      <div className="border border-slate-800 rounded-2xl p-6 bg-slate-900/60">
        <h1 className="text-2xl font-bold inline-flex items-center gap-2">
          <HelpCircle className="h-5 w-5" />
          Help Center
        </h1>
        <p className="text-slate-400 text-sm">
          Find answers to common questions and get support
        </p>

        <div className="mt-4 flex flex-wrap gap-3">
          <button className="px-4 py-2 border border-cyan-500 rounded-xl text-sm hover:bg-slate-800 transition">
            Contact Support
          </button>
          <button className="px-4 py-2 border border-emerald-500 rounded-xl text-sm hover:bg-slate-800 transition">
            View Guides
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="border border-slate-800 rounded-xl p-4 bg-slate-900">
          <h2 className="text-sm font-semibold inline-flex items-center gap-2">
            <Users className="h-4 w-4" />
            Investor Help
          </h2>
          <p className="text-xs text-slate-400">
            Learn how to connect and manage investors
          </p>
        </div>

        <div className="border border-slate-800 rounded-xl p-4 bg-slate-900">
          <h2 className="text-sm font-semibold inline-flex items-center gap-2">
            <Landmark className="h-4 w-4" />
            Loan Help
          </h2>
          <p className="text-xs text-slate-400">
            Guidance for banking and debt applications
          </p>
        </div>
      </div>

      <div className="border border-slate-800 rounded-2xl p-6 bg-slate-900">
        <h2 className="text-lg font-bold mb-4">Frequently Asked Questions</h2>

        <div className="space-y-3 text-sm text-slate-400">
          <div className="border border-slate-700 rounded-xl p-3">
            How to upload pitch deck?
          </div>
          <div className="border border-slate-700 rounded-xl p-3">
            What documents are required for verification?
          </div>
          <div className="border border-slate-700 rounded-xl p-3">
            How to message an advisor?
          </div>
        </div>
      </div>

      <div className="border border-slate-800 rounded-xl p-6 bg-slate-900">
        <h2 className="text-lg font-bold mb-3">Need More Help?</h2>
        <p className="text-sm text-slate-400">
          Raise a ticket or contact platform administrators for further
          assistance
        </p>
      </div>
    </section>
  );
}
