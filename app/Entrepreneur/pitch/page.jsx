export default function Page() {
  return (
    <section className="p-6 md:p-10 space-y-8 bg-slate-950 text-white min-h-screen">
      <div className="border border-slate-800 rounded-2xl p-6 bg-slate-900/60">
        <h1 className="text-2xl font-bold">Pitch Deck</h1>
        <p className="text-slate-400 text-sm">
          Create credibility and attract the right investors
        </p>

        <div className="mt-4 flex flex-wrap gap-3">
          <button className="px-4 py-2 border border-emerald-500 rounded-xl text-sm hover:bg-slate-800 transition">
            Upload Deck
          </button>
          <button className="px-4 py-2 border border-cyan-500 rounded-xl text-sm hover:bg-slate-800 transition">
            Edit Pitch
          </button>
          <button className="px-4 py-2 border border-indigo-500 rounded-xl text-sm hover:bg-slate-800 transition">
            New Version
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <div className="border border-slate-800 rounded-2xl p-4 bg-slate-900">
          <h2 className="text-xs text-slate-400">Views</h2>
          <p className="text-lg font-semibold">14</p>
        </div>

        <div className="border border-slate-800 rounded-2xl p-4 bg-slate-900">
          <h2 className="text-xs text-slate-400">Shortlisted</h2>
          <p className="text-lg font-semibold">5</p>
        </div>

        <div className="border border-slate-800 rounded-2xl p-4 bg-slate-900">
          <h2 className="text-xs text-slate-400">Downloads</h2>
          <p className="text-lg font-semibold">8</p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        <div className="w-full md:w-2/3 border border-slate-800 rounded-2xl p-6 bg-slate-900">
          <h2 className="text-lg font-bold mb-4">Current Deck</h2>
          <div className="h-80 flex items-center justify-center text-slate-500">
            Pitch deck preview area
          </div>
        </div>

        <div className="w-full md:w-1/3 border border-slate-800 rounded-2xl p-6 bg-slate-900">
          <h2 className="text-lg font-bold mb-4">Versions</h2>
          <p className="text-sm text-slate-400">
            Previous pitch deck versions will be listed here
          </p>
        </div>
      </div>
    </section>
  );
}
