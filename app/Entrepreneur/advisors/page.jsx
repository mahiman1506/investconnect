export default function Page() {
  return (
    <section className="p-6 md:p-10 space-y-8 bg-slate-950 text-white min-h-screen">
      <div className="border border-slate-800 rounded-2xl p-6 bg-slate-900/60">
        <h1 className="text-2xl font-bold">Advisors</h1>
        <p className="text-slate-400 text-sm">
          Connect with trusted mentors and experts
        </p>

        <div className="mt-4 flex flex-wrap gap-3">
          <button className="px-4 py-2 border border-emerald-500 rounded-xl text-sm hover:bg-slate-800 transition">
            Find Advisors
          </button>
          <button className="px-4 py-2 border border-cyan-500 rounded-xl text-sm hover:bg-slate-800 transition">
            Invite Advisor
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <div className="border border-slate-800 rounded-2xl p-4 bg-slate-900">
          <h2 className="text-xs text-slate-400">Connected Advisors</h2>
          <p className="text-lg font-semibold">2</p>
        </div>

        <div className="border border-slate-800 rounded-2xl p-4 bg-slate-900">
          <h2 className="text-xs text-slate-400">Conversations</h2>
          <p className="text-lg font-semibold">4</p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        <div className="w-full md:w-2/3 space-y-6">
          <div className="border border-slate-800 rounded-2xl p-4 bg-slate-900 flex flex-wrap gap-4">
            <input
              className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm placeholder-slate-500"
              placeholder="Filter by expertise"
            />
            <select className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-slate-400">
              <option>Sort by rating</option>
              <option>Most Experienced</option>
              <option>Recently Active</option>
            </select>
          </div>

          <div className="advisor-row border border-slate-800 rounded-2xl p-4 bg-slate-900 flex justify-between items-center">
            <div>
              <h2 className="font-semibold">Advisor Name</h2>
              <p className="text-xs text-slate-400">
                Consultant – Expertise Area
              </p>
            </div>
            <div className="flex gap-3">
              <button className="px-3 py-1 border border-emerald-500 rounded-lg text-xs hover:bg-slate-800 transition">
                Message
              </button>
              <button className="px-3 py-1 border border-cyan-500 rounded-lg text-xs hover:bg-slate-800 transition">
                Schedule
              </button>
            </div>
          </div>
        </div>

        <div className="w-full md:w-1/3 border border-slate-800 rounded-2xl p-6 bg-slate-900">
          <h2 className="text-lg font-bold mb-4">My Advisors</h2>
          <p className="text-sm text-slate-400">
            Your connected advisors will appear here
          </p>
        </div>
      </div>
    </section>
  );
}
