export default function Page() {
  return (
    <section className="p-6 md:p-10 space-y-6 bg-slate-950 text-white min-h-screen">
      <div className="border border-slate-800 rounded-2xl p-6 bg-slate-900/60">
        <h1 className="text-2xl font-bold">Notifications</h1>
        <p className="text-slate-400 text-sm">
          Stay updated with investor and banker activity
        </p>

        <div className="mt-4 flex flex-wrap gap-3">
          <button className="px-4 py-2 border border-emerald-500 rounded-xl text-sm hover:bg-slate-800 transition">
            Mark All as Read
          </button>
          <button className="px-4 py-2 border border-cyan-500 rounded-xl text-sm hover:bg-slate-800 transition">
            Clear All
          </button>
        </div>
      </div>

      <div className="border border-slate-800 rounded-2xl p-4 bg-slate-900 flex flex-wrap gap-4">
        <button className="px-3 py-1 border border-slate-700 rounded-lg text-xs text-slate-400">
          All
        </button>
        <button className="px-3 py-1 border border-slate-700 rounded-lg text-xs text-slate-400">
          Investors
        </button>
        <button className="px-3 py-1 border border-slate-700 rounded-lg text-xs text-slate-400">
          Loans
        </button>
      </div>

      <div className="space-y-4">
        <div className="notification-row border border-slate-800 rounded-xl p-4 bg-slate-950 flex justify-between items-center">
          <div>
            <h3 className="font-semibold text-sm">Investor Activity</h3>
            <p className="text-xs text-slate-400">
              An investor viewed your pitch deck
            </p>
          </div>

          <div className="flex gap-3">
            <button className="px-3 py-1 border border-emerald-500 rounded-lg text-xs hover:bg-slate-900 transition">
              View Details
            </button>
            <button className="px-3 py-1 border border-cyan-500 rounded-lg text-xs hover:bg-slate-900 transition">
              Delete
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
