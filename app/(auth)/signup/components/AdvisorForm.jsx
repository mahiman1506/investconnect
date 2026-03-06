"use client";

export default function AdvisorFields({
  advisorType,
  setAdvisorType,
  firmName,
  setFirmName,
  experienceYears,
  setExperienceYears,
  expertise,
  setExpertise,
  services,
  setServices,
  portfolio,
  setPortfolio,
  linkedin,
  setLinkedin,
}) {
  const advisorTypes = [
    "Business Consultant",
    "Financial Advisor",
    "Startup Mentor",
    "Growth Consultant",
    "Legal Advisor",
  ];

  const expertiseOptions = [
    "Business Strategy",
    "Financial Planning",
    "Marketing",
    "Branding",
    "Fundraising",
    "Legal Compliance",
    "Operations",
    "HR & Team Building",
    "Technology Consulting",
  ];

  const serviceOptions = [
    "Business Planning",
    "Pitch Deck Review",
    "Financial Modelling",
    "Market Research",
    "Business Expansion",
    "Valuation Consulting",
  ];

  const toggleExpertise = (item) => {
    if (expertise.includes(item)) {
      setExpertise(expertise.filter((i) => i !== item));
    } else {
      setExpertise([...expertise, item]);
    }
  };

  const toggleService = (item) => {
    if (services.includes(item)) {
      setServices(services.filter((i) => i !== item));
    } else {
      setServices([...services, item]);
    }
  };

  // const handlePortfolioUpload = (e) => {
  //   setPortfolio(e.target.files[0] || null);
  // };

  return (
    <div className="mt-6 p-5 rounded-2xl border border-slate-800 bg-slate-900/60 shadow-inner space-y-6">
      {/* ---------- HEADER ---------- */}
      <h3 className="text-lg font-semibold text-slate-200 border-b border-slate-700 pb-2">
        Advisor Details
      </h3>

      {/* Advisor Type */}
      <div>
        <label className="block text-sm text-slate-300 mb-1">
          Advisor Type
        </label>
        <select
          value={advisorType}
          onChange={(e) => setAdvisorType(e.target.value)}
          className="w-full rounded-xl bg-slate-900/80 border border-slate-700 px-4 py-2
          text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/40"
        >
          <option value="" disabled>
            Select advisor type
          </option>
          {advisorTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      {/* Company / Firm Name */}
      <div>
        <label className="block text-sm text-slate-300 mb-1">
          Company / Firm Name
        </label>
        <input
          type="text"
          placeholder="ABC Consulting Services"
          value={firmName}
          onChange={(e) => setFirmName(e.target.value)}
          className="w-full rounded-xl bg-slate-900/80 border border-slate-700 px-4 py-2
          text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/40"
        />
      </div>

      {/* Years of Experience */}
      <div>
        <label className="block text-sm text-slate-300 mb-1">
          Years of Experience
        </label>
        <input
          type="number"
          placeholder="5"
          value={experienceYears}
          onChange={(e) => setExperienceYears(e.target.value)}
          className="w-full rounded-xl bg-slate-900/80 border border-slate-700 px-4 py-2
          text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/40"
        />
      </div>

      {/* ---------- Areas of Expertise ---------- */}
      <h3 className="text-lg font-semibold text-slate-200 pb-2 border-b border-slate-700">
        Areas of Expertise
      </h3>

      <div className="grid grid-cols-2 gap-2">
        {expertiseOptions.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => toggleExpertise(item)}
            className={`px-3 py-2 rounded-lg text-sm border ${
              expertise.includes(item)
                ? "bg-emerald-600 border-emerald-500 text-white"
                : "bg-slate-900 border-slate-700 text-slate-300"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {/* ---------- Services Provided ---------- */}
      <h3 className="text-lg font-semibold text-slate-200 pb-2 border-b border-slate-700">
        Services Provided
      </h3>

      <div className="grid grid-cols-2 gap-2">
        {serviceOptions.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => toggleService(item)}
            className={`px-3 py-2 rounded-lg text-sm border ${
              services.includes(item)
                ? "bg-emerald-600 border-emerald-500 text-white"
                : "bg-slate-900 border-slate-700 text-slate-300"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {/* ---------- Portfolio Upload ---------- */}
      {/* <h3 className="text-lg font-semibold text-slate-200 pb-2 border-b border-slate-700">
        Portfolio Upload (Optional)
      </h3>

      <input
        type="file"
        onChange={handlePortfolioUpload}
        className="w-full rounded-xl bg-slate-900/80 border border-slate-700 px-3 py-2 text-sm
        outline-none cursor-pointer"
      />

      {portfolio && (
        <p className="text-xs text-slate-400 mt-2">
          Selected: {portfolio.name}
        </p>
      )} */}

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
    </div>
  );
}
