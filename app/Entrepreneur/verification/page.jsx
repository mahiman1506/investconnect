export default function Page() {
  return (
    <section className="p-6 md:p-10 space-y-6 bg-slate-950 text-white min-h-screen">
      <div className="border border-slate-800 rounded-2xl p-6 bg-slate-900/60">
        <h1 className="text-2xl font-bold">Verification</h1>
        <p className="text-slate-400 text-sm">
          Verify your profile to build trust with investors
        </p>

        <div className="mt-4 flex flex-wrap gap-3">
          <button className="px-4 py-2 border border-emerald-500 rounded-xl text-sm hover:bg-slate-800 transition">
            Start Verification
          </button>
          <button className="px-4 py-2 border border-cyan-500 rounded-xl text-sm hover:bg-slate-800 transition">
            Upload Documents
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="border border-slate-800 rounded-xl p-4 bg-slate-900">
          <h2 className="text-xs text-slate-400">Identity Status</h2>
          <p className="text-sm font-semibold">Pending</p>
        </div>

        <div className="border border-slate-800 rounded-xl p-4 bg-slate-900">
          <h2 className="text-xs text-slate-400">Startup Status</h2>
          <p className="text-sm font-semibold">Not Submitted</p>
        </div>
      </div>

      <div className="border border-slate-800 rounded-2xl p-6 bg-slate-900">
        <h2 className="text-lg font-bold mb-4">Required Documents</h2>

        <ul className="text-sm text-slate-400 space-y-2">
          <li>Government ID Proof</li>
          <li>Business Registration Certificate</li>
          <li>GST Returns</li>
          <li>Cap Table</li>
        </ul>
      </div>

      <div className="border border-slate-800 rounded-xl p-6 bg-slate-900">
        <h2 className="text-lg font-bold mb-3">Verification Timeline</h2>
        <p className="text-sm text-slate-400">
          Track all verification submissions and updates here
        </p>
      </div>
    </section>
  );
}
