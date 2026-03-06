"use client";

export default function InvestorFields({
  investorType,
  setInvestorType,
  budgetRange,
  setBudgetRange,
  industries,
  setIndustries,
  experienceYears,
  setExperienceYears,
  experienceStartups,
  setExperienceStartups,
  linkedin,
  setLinkedin,
  documents,
  setDocuments,
}) {
  const industryOptions = [
    "Technology",
    "Finance",
    "Healthcare",
    "Education",
    "Real Estate",
    "Manufacturing",
    "E-Commerce",
    "Energy",
    "Food & Beverages",
  ];

  const handleIndustryToggle = (industry) => {
    if (industries.includes(industry)) {
      setIndustries(industries.filter((i) => i !== industry));
    } else {
      setIndustries([...industries, industry]);
    }
  };

  // const handleDocumentUpload = (e) => {
  //   setDocuments([...documents, ...Array.from(e.target.files)]);
  // };

  return (
    <div className="mt-6 p-5 rounded-2xl border border-slate-800 bg-slate-900/60 shadow-inner space-y-5">
      {/* Header */}
      <h3 className="text-lg font-semibold text-slate-200 border-b border-slate-700 pb-2">
        Investor Details
      </h3>

      {/* Investor Type */}
      <div>
        <label className="block text-sm text-slate-300 mb-1">
          Investor Type
        </label>
        <select
          value={investorType}
          onChange={(e) => setInvestorType(e.target.value)}
          className="w-full rounded-xl bg-slate-900/80 border border-slate-700 px-4 py-2
          text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/40"
        >
          <option value="" disabled>
            Select investor type
          </option>
          <option value="Individual">Individual</option>
          <option value="Angel Investor">Angel Investor</option>
          <option value="Venture Capitalist">Venture Capitalist</option>
          <option value="Institutional">Institutional</option>
        </select>
      </div>

      {/* Budget Range */}
      <div>
        <label className="block text-sm text-slate-300 mb-1">
          Budget Range (₹)
        </label>
        <select
          value={budgetRange}
          onChange={(e) => setBudgetRange(e.target.value)}
          className="w-full rounded-xl bg-slate-900/80 border border-slate-700 px-4 py-2
          text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/40"
        >
          <option value="" disabled>
            Select budget
          </option>
          <option value="1L - 5L">1,00,000 – 5,00,000</option>
          <option value="5L - 25L">5,00,000 – 25,00,000</option>
          <option value="25L - 1Cr">25,00,000 – 1 Crore</option>
          <option value="1Cr+">1 Crore +</option>
        </select>
      </div>

      {/* Preferred Industries */}
      <div>
        <label className="block text-sm text-slate-300 mb-2">
          Preferred Industries
        </label>

        <div className="grid grid-cols-2 gap-2">
          {industryOptions.map((industry) => (
            <button
              key={industry}
              type="button"
              onClick={() => handleIndustryToggle(industry)}
              className={`px-3 py-2 rounded-lg text-sm border ${
                industries.includes(industry)
                  ? "bg-emerald-600 border-emerald-500 text-white"
                  : "bg-slate-900 border-slate-700 text-slate-300"
              }`}
            >
              {industry}
            </button>
          ))}
        </div>
      </div>

      {/* Experience */}
      <div>
        <label className="block text-sm text-slate-300 mb-1">Experience</label>

        <div className="grid grid-cols-2 gap-3">
          <input
            type="number"
            placeholder="Years"
            value={experienceYears}
            onChange={(e) => setExperienceYears(e.target.value)}
            className="rounded-xl bg-slate-900/80 border border-slate-700 px-4 py-2 text-sm
            outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/40"
          />

          <input
            type="number"
            placeholder="Deals / Startups"
            value={experienceStartups}
            onChange={(e) => setExperienceStartups(e.target.value)}
            className="rounded-xl bg-slate-900/80 border border-slate-700 px-4 py-2 text-sm
            outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/40"
          />
        </div>
      </div>

      {/* LinkedIn URL */}
      <div>
        <label className="block text-sm text-slate-300 mb-1">
          LinkedIn URL
        </label>
        <input
          type="text"
          placeholder="https://linkedin.com/in/username"
          value={linkedin}
          onChange={(e) => setLinkedin(e.target.value)}
          className="w-full rounded-xl bg-slate-900/80 border border-slate-700 px-4 py-2
          text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/40"
        />
      </div>

      {/* Document Upload */}
      {/* <div>
        <label className="block text-sm text-slate-300 mb-1">
          Documents Upload
        </label>

        <input
          type="file"
          multiple
          onChange={handleDocumentUpload}
          className="w-full rounded-xl bg-slate-900/80 border border-slate-700 px-3 py-2 text-sm
          outline-none cursor-pointer"
        />

        {documents?.length > 0 && (
          <div className="mt-2 text-xs text-slate-400">
            {documents.length} file(s) selected
          </div>
        )}
      </div> */}
    </div>
  );
}
