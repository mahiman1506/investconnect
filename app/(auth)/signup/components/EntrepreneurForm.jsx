"use client";

export default function EntrepreneurFields({
  startupName,
  setStartupName,
  industry,
  setIndustry,
  stage,
  setStage,
  pitchSummary,
  setPitchSummary,
  problem,
  setProblem,
  targetMarket,
  setTargetMarket,
  investmentAmount,
  setInvestmentAmount,
  equityOffered,
  setEquityOffered,
  revenue,
  setRevenue,
  pitchDeck,
  setPitchDeck,
}) {
  const startupStages = [
    "Idea Stage",
    "Prototype",
    "MVP Launched",
    "Early Traction",
    "Growth Stage",
    "Scaling",
  ];

  const industries = [
    "Technology",
    "E-Commerce",
    "Healthcare",
    "Gaming & Esports",
    "Finance",
    "EdTech",
    "AI & ML",
    "Real Estate",
    "Food & Beverage",
    "Manufacturing",
    "Agriculture",
  ];

  // const handlePitchDeckUpload = (e) => {
  //   setPitchDeck(e.target.files[0]);
  // };

  return (
    <div className="mt-6 p-5 rounded-2xl border border-slate-800 bg-slate-900/60 shadow-inner space-y-6">
      {/* ---------- HEADER ---------- */}
      <h3 className="text-lg font-semibold text-slate-200 border-b border-slate-700 pb-2">
        Startup Details
      </h3>

      {/* Startup Name */}
      <div>
        <label className="block text-sm text-slate-300 mb-1">
          Startup Name
        </label>
        <input
          type="text"
          placeholder="My Startup Pvt Ltd"
          value={startupName}
          onChange={(e) => setStartupName(e.target.value)}
          className="w-full rounded-xl bg-slate-900/80 border border-slate-700 px-4 py-2 text-sm
          outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/40"
        />
      </div>

      {/* Industry */}
      <div>
        <label className="block text-sm text-slate-300 mb-1">Industry</label>
        <select
          value={industry}
          onChange={(e) => setIndustry(e.target.value)}
          className="w-full rounded-xl bg-slate-900/80 border border-slate-700 px-4 py-2 text-sm
          outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/40"
        >
          <option value="" disabled>
            Select industry
          </option>
          {industries.map((ind) => (
            <option key={ind} value={ind}>
              {ind}
            </option>
          ))}
        </select>
      </div>

      {/* Stage */}
      <div>
        <label className="block text-sm text-slate-300 mb-1">
          Startup Stage
        </label>
        <select
          value={stage}
          onChange={(e) => setStage(e.target.value)}
          className="w-full rounded-xl bg-slate-900/80 border border-slate-700 px-4 py-2 text-sm
          outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/40"
        >
          <option value="" disabled>
            Select stage
          </option>
          {startupStages.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      {/* Pitch Summary */}
      <div>
        <label className="block text-sm text-slate-300 mb-1">
          Pitch Summary
        </label>
        <textarea
          placeholder="Describe your startup in 3–4 lines..."
          value={pitchSummary}
          onChange={(e) => setPitchSummary(e.target.value)}
          rows={3}
          className="w-full rounded-xl bg-slate-900/80 border border-slate-700 px-4 py-3 text-sm
          outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/40 resize-none"
        />
      </div>

      {/* Problem Statement */}
      <div>
        <label className="block text-sm text-slate-300 mb-1">
          Problem Statement
        </label>
        <textarea
          placeholder="What problem is your startup solving?"
          value={problem}
          onChange={(e) => setProblem(e.target.value)}
          rows={3}
          className="w-full rounded-xl bg-slate-900/80 border border-slate-700 px-4 py-3 text-sm
          outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/40 resize-none"
        />
      </div>

      {/* Target Market */}
      <div>
        <label className="block text-sm text-slate-300 mb-1">
          Target Market
        </label>
        <textarea
          placeholder="Who are your customers? Which market are you targeting?"
          value={targetMarket}
          onChange={(e) => setTargetMarket(e.target.value)}
          rows={3}
          className="w-full rounded-xl bg-slate-900/80 border border-slate-700 px-4 py-3 text-sm
          outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/40 resize-none"
        />
      </div>

      {/* ---------- FUNDING REQUIREMENTS ---------- */}
      <h3 className="text-lg font-semibold text-slate-200 border-b border-slate-700 pb-2">
        Funding Requirements
      </h3>

      <div className="space-y-4">
        {/* Investment Amount */}
        <div>
          <label className="block text-sm text-slate-300 mb-1">
            Investment Amount (₹)
          </label>
          <input
            type="number"
            placeholder="5000000"
            value={investmentAmount}
            onChange={(e) => setInvestmentAmount(e.target.value)}
            className="w-full rounded-xl bg-slate-900/80 border border-slate-700 px-4 py-2 text-sm
            outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/40"
          />
        </div>

        {/* Equity Offered */}
        <div>
          <label className="block text-sm text-slate-300 mb-1">
            Equity Offered (%)
          </label>
          <input
            type="number"
            placeholder="10"
            value={equityOffered}
            onChange={(e) => setEquityOffered(e.target.value)}
            className="w-full rounded-xl bg-slate-900/80 border border-slate-700 px-4 py-2 text-sm
            outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/40"
          />
        </div>

        {/* Current Revenue */}
        <div>
          <label className="block text-sm text-slate-300 mb-1">
            Current Revenue (optional)
          </label>
          <input
            type="number"
            placeholder="0"
            value={revenue}
            onChange={(e) => setRevenue(e.target.value)}
            className="w-full rounded-xl bg-slate-900/80 border border-slate-700 px-4 py-2 text-sm
            outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/40"
          />
        </div>
      </div>

      {/* ---------- PITCH DECK UPLOAD ---------- */}
      {/* <div>
        <h3 className="text-lg font-semibold text-slate-200 pb-2 border-b border-slate-700">
          Upload Pitch Deck
        </h3>

        <input
          type="file"
          onChange={handlePitchDeckUpload}
          className="w-full rounded-xl bg-slate-900/80 border border-slate-700 px-3 py-2 text-sm
          outline-none cursor-pointer"
        />

        {pitchDeck && (
          <p className="text-xs text-slate-400 mt-2">
            Selected: {pitchDeck.name}
          </p>
        )}
      </div> */}
    </div>
  );
}
