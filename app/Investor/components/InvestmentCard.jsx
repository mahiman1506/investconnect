import { FileText, TrendingUp, Calendar } from "lucide-react";

export default function InvestmentCard({ investment, startup }) {
  const {
    id,
    amount = 0,
    equity = 0,
    createdAt = new Date().toISOString(),
    status = "Active",
  } = investment;

  const {
    startupName = "Startup Name",
    industry = "Technology",
    stage = "Seed",
  } = startup || {};

  // Calculate simple MOIC (1-1.5x for demo)
  const currentValue = amount * 1.15;
  const moic = (currentValue / amount).toFixed(2);
  const gain = currentValue - amount;

  const investmentDate = new Date(createdAt).toLocaleDateString("en-IN", {
    month: "short",
    year: "numeric",
  });

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-teal-400/40">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h3 className="text-lg font-semibold">{startupName}</h3>
          <p className="text-xs text-slate-400">
            {industry} • {stage} • {status}
          </p>

          <div className="mt-3 flex flex-wrap gap-6 text-sm">
            <Metric
              label="Amount Invested"
              value={`₹${(amount / 100000).toFixed(2)}L`}
            />
            <Metric label="Equity" value={`${equity}%`} />
            <Metric
              label="Current Value"
              value={`₹${(currentValue / 100000).toFixed(2)}L`}
              highlight
            />
            <Metric label="MOIC" value={`${moic}x`} highlight />
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button className="flex items-center gap-2 rounded-lg bg-teal-500 px-4 py-2 text-sm font-medium text-black hover:bg-teal-400">
            <TrendingUp size={16} />
            Performance
          </button>

          <button className="flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2 text-sm hover:border-teal-400">
            <FileText size={16} />
            Documents
          </button>
        </div>
      </div>
    </div>
  );
}

function Metric({ label, value, highlight }) {
  return (
    <div>
      <p className="text-slate-400">{label}</p>
      <p
        className={`font-medium ${highlight ? "text-green-400" : "text-white"}`}
      >
        {value}
      </p>
    </div>
  );
}
