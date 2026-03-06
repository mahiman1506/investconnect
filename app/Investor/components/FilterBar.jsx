export default function FilterBar({ onFilterChange }) {
  return (
    <div className="sticky top-0 z-10 rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
      <div className="flex flex-wrap items-center gap-3">
        <input
          type="text"
          placeholder="Search startups..."
          onChange={(e) => onFilterChange("searchTerm", e.target.value)}
          className="filter-select max-w-xs"
        />

        <select
          className="filter-select"
          onChange={(e) => onFilterChange("industry", e.target.value)}
        >
          <option value="">Industry</option>
          <option value="SaaS">SaaS</option>
          <option value="FinTech">FinTech</option>
          <option value="HealthTech">HealthTech</option>
          <option value="EdTech">EdTech</option>
          <option value="E-Commerce">E-Commerce</option>
          <option value="AI/ML">AI/ML</option>
          <option value="Other">Other</option>
        </select>

        <select
          className="filter-select"
          onChange={(e) => onFilterChange("stage", e.target.value)}
        >
          <option value="">Stage</option>
          <option value="Idea">Idea</option>
          <option value="MVP">MVP</option>
          <option value="Seed">Seed</option>
          <option value="Series A">Series A</option>
          <option value="Series B">Series B</option>
        </select>

        <select className="filter-select">
          <option>Ticket Size</option>
          <option>₹10L – ₹25L</option>
          <option>₹25L – ₹1Cr</option>
          <option>₹1Cr+</option>
        </select>

        <select className="filter-select">
          <option>Location</option>
          <option>India</option>
          <option>Global</option>
        </select>

        <div className="ml-auto">
          <select className="filter-select">
            <option>Sort by</option>
            <option>Most Relevant</option>
            <option>Recently Added</option>
            <option>High Traction</option>
          </select>
        </div>
      </div>
    </div>
  );
}
