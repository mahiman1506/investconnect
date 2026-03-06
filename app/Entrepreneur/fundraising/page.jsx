export default function Page() {
  return (
    <section className="p-6 md:p-10 space-y-8 bg-slate-950 text-white min-h-screen">
      <div className="border border-slate-800 rounded-2xl p-6 bg-slate-900/60">
        <h1 className="text-2xl font-bold">Fundraising</h1>
        <p className="text-slate-400 text-sm">
          Manage your funding ask and track investor engagement
        </p>

        <div className="mt-4 flex gap-3">
          <button className="px-4 py-2 border border-emerald-500 rounded-xl text-sm hover:bg-slate-800 transition">
            Update Funding Ask
          </button>
          <button className="px-4 py-2 border border-cyan-500 rounded-xl text-sm hover:bg-slate-800 transition">
            Upload Financials
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="metric-card border border-slate-800 rounded-2xl p-4 bg-slate-900">
          <h2 className="text-slate-400 text-xs">Funding Goal</h2>
          <p className="text-xl font-semibold">₹10,00,000</p>
        </div>

        <div className="metric-card border border-slate-800 rounded-2xl p-4 bg-slate-900">
          <h2 className="text-slate-400 text-xs">Raised</h2>
          <p className="text-xl font-semibold">₹2,50,000</p>
        </div>

        <div className="metric-card border border-slate-800 rounded-2xl p-4 bg-slate-900">
          <h2 className="text-slate-400 text-xs">Equity Offered</h2>
          <p className="text-xl font-semibold">12%</p>
        </div>
      </div>

      <div className="border border-slate-800 rounded-2xl p-6 bg-slate-900">
        <h2 className="text-lg font-bold mb-4">Progress Overview</h2>
        <div className="h-64 flex items-center justify-center text-slate-500">
          Funding graph component area
        </div>
      </div>

      <div className="border border-slate-800 rounded-2xl p-6 bg-slate-900">
        <h2 className="text-lg font-bold mb-4">Use of Funds</h2>

        <div className="space-y-3">
          <div>
            <span className="text-xs text-slate-400">Product Development</span>
            <div className="w-full bg-slate-800 rounded-full h-2">
              <div className="bg-emerald-500 h-2 rounded-full w-2/5"></div>
            </div>
          </div>

          <div>
            <span className="text-xs text-slate-400">Marketing</span>
            <div className="w-full bg-slate-800 rounded-full h-2">
              <div className="bg-cyan-500 h-2 rounded-full w-1/5"></div>
            </div>
          </div>
        </div>
      </div>

      <div className="border border-slate-800 rounded-2xl p-6 bg-slate-900">
        <h2 className="text-lg font-bold mb-4">Investor Activity</h2>
        <div className="text-sm text-slate-400">
          Recent views, messages, and meeting requests will appear here
        </div>
      </div>
    </section>
  );
}
