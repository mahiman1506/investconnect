export default function GeneralSettings() {
  return (
    <div className="bg-[#0B1228]/70 border border-white/10 rounded-xl p-6 space-y-6">
      <h2 className="text-lg font-semibold">General Settings</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input label="Platform Name" value="InvestConnect" />
        <Input label="Support Email" value="support@investconnect.com" />
        <Select label="Default Currency" options={["INR", "USD", "EUR"]} />
        <Select label="Time Zone" options={["Asia/Kolkata", "UTC"]} />
      </div>

      <Toggle
        title="Maintenance Mode"
        description="Temporarily disable platform access"
      />
    </div>
  );
}

const Input = ({ label, value }) => (
  <div>
    <label className="text-sm text-slate-400">{label}</label>
    <input
      defaultValue={value}
      className="mt-1 w-full bg-transparent border border-white/10 rounded-lg px-3 py-2"
    />
  </div>
);

const Select = ({ label, options }) => (
  <div>
    <label className="text-sm text-slate-400">{label}</label>
    <select className="mt-1 w-full bg-transparent border border-white/10 rounded-lg px-3 py-2 filter-select">
      {options.map((o) => (
        <option key={o}>{o}</option>
      ))}
    </select>
  </div>
);

const Toggle = ({ title, description }) => (
  <div className="flex items-center justify-between border-t border-white/10 pt-4">
    <div>
      <p className="font-medium">{title}</p>
      <p className="text-xs text-slate-400">{description}</p>
    </div>
    <input type="checkbox" className="h-5 w-5 accent-emerald-500" />
  </div>
);
