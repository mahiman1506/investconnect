import Toggle from "../../components/settings/Toggle";

export default function SecuritySettings() {
  return (
    <div className="bg-[#0B1228]/70 border border-white/10 rounded-xl p-6 space-y-4">
      <h2 className="text-lg font-semibold">Security</h2>

      <Toggle
        title="Enforce 2FA"
        description="Mandatory two-factor authentication"
      />
      <Toggle
        title="IP Allowlisting"
        description="Restrict admin access by IP"
      />

      <div className="flex flex-row gap-2 items-center">
        <label className="text-sm text-slate-400">
          Session Timeout (minutes) :
        </label>
        <input
          defaultValue="30"
          className="mt-1 w-40 bg-transparent border border-white/10 rounded-lg px-3 py-2"
        />
      </div>
    </div>
  );
}
