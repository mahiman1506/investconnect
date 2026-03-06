export default function IntegrationsSettings() {
  return (
    <div className="bg-[#0B1228]/70 border border-white/10 rounded-xl p-6 space-y-4">
      <h2 className="text-lg font-semibold">Integrations</h2>

      <Integration name="Razorpay" status="Connected" />
      <Integration name="SMTP Email" status="Connected" />
      <Integration name="Webhooks" status="Not Connected" />
    </div>
  );
}

const Integration = ({ name, status }) => (
  <div className="flex items-center justify-between border-b border-white/5 py-3">
    <span>{name}</span>
    <span
      className={`text-sm ${
        status === "Connected" ? "text-emerald-400" : "text-slate-400"
      }`}
    >
      {status}
    </span>
  </div>
);
