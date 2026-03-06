"use client";

export default function BankerFields({
  bankName,
  setBankName,
  branchLocation,
  setBranchLocation,
  designation,
  setDesignation,
  experienceYears,
  setExperienceYears,
  loanServices,
  setLoanServices,
  minTurnover,
  setMinTurnover,
  requiredDocs,
  setRequiredDocs,
}) {
  const serviceOptions = [
    "Business Loan",
    "Startup Loan",
    "MSME Loan",
    "Working Capital",
  ];

  const toggleService = (service) => {
    if (loanServices.includes(service)) {
      setLoanServices(loanServices.filter((s) => s !== service));
    } else {
      setLoanServices([...loanServices, service]);
    }
  };

  return (
    <div className="mt-6 p-5 rounded-2xl border border-slate-800 bg-slate-900/60 shadow-inner space-y-6">
      {/* ---------- HEADER ---------- */}
      <h3 className="text-lg font-semibold text-slate-200 border-b border-slate-700 pb-2">
        Banker Details
      </h3>

      {/* Bank Name */}
      <div>
        <label className="block text-sm text-slate-300 mb-1">Bank Name</label>
        <input
          type="text"
          placeholder="State Bank of India"
          value={bankName}
          onChange={(e) => setBankName(e.target.value)}
          className="w-full rounded-xl bg-slate-900/80 border border-slate-700 px-4 py-2 text-sm 
          outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/40"
        />
      </div>

      {/* Branch Location */}
      <div>
        <label className="block text-sm text-slate-300 mb-1">
          Branch Location
        </label>
        <input
          type="text"
          placeholder="Mumbai, Maharashtra"
          value={branchLocation}
          onChange={(e) => setBranchLocation(e.target.value)}
          className="w-full rounded-xl bg-slate-900/80 border border-slate-700 px-4 py-2 text-sm 
          outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/40"
        />
      </div>

      {/* Designation */}
      <div>
        <label className="block text-sm text-slate-300 mb-1">Designation</label>
        <input
          type="text"
          placeholder="Loan Officer, Branch Manager..."
          value={designation}
          onChange={(e) => setDesignation(e.target.value)}
          className="w-full rounded-xl bg-slate-900/80 border border-slate-700 px-4 py-2 text-sm 
          outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/40"
        />
      </div>

      {/* Experience (Years) */}
      <div>
        <label className="block text-sm text-slate-300 mb-1">
          Experience (Years)
        </label>
        <input
          type="number"
          placeholder="5"
          value={experienceYears}
          onChange={(e) => setExperienceYears(e.target.value)}
          className="w-full rounded-xl bg-slate-900/80 border border-slate-700 px-4 py-2 text-sm 
          outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/40"
        />
      </div>

      {/* ---------- Loan Services ---------- */}
      <h3 className="text-lg font-semibold text-slate-200 pb-2 border-b border-slate-700">
        Loan Services You Provide
      </h3>

      <div className="grid grid-cols-2 gap-3">
        {serviceOptions.map((service) => (
          <button
            key={service}
            type="button"
            onClick={() => toggleService(service)}
            className={`px-3 py-2 rounded-lg text-sm border ${
              loanServices.includes(service)
                ? "bg-emerald-600 border-emerald-500 text-white"
                : "bg-slate-900 border-slate-700 text-slate-300"
            }`}
          >
            {service}
          </button>
        ))}
      </div>

      {/* ---------- Eligibility Requirements ---------- */}
      <h3 className="text-lg font-semibold text-slate-200 pb-2 border-b border-slate-700">
        Eligibility Requirements
      </h3>

      {/* Minimum Turnover */}
      <div>
        <label className="block text-sm text-slate-300 mb-1">
          Minimum Turnover (₹)
        </label>
        <input
          type="number"
          placeholder="1000000"
          value={minTurnover}
          onChange={(e) => setMinTurnover(e.target.value)}
          className="w-full rounded-xl bg-slate-900/80 border border-slate-700 px-4 py-2 text-sm 
          outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/40"
        />
      </div>

      {/* Required Documents */}
      <div>
        <label className="block text-sm text-slate-300 mb-1">
          Required Docs
        </label>
        <textarea
          placeholder="GST Certificate, Bank Statements, PAN Card..."
          value={requiredDocs}
          onChange={(e) => setRequiredDocs(e.target.value)}
          rows={3}
          className="w-full rounded-xl bg-slate-900/80 border border-slate-700 px-4 py-3 text-sm 
          outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/40 resize-none"
        />
      </div>
    </div>
  );
}
