import Input from "../../components/settings/Input";

export default function BillingSettings() {
  return (
    <div className="bg-[#0B1228]/70 border border-white/10 rounded-xl p-6 space-y-4">
      <h2 className="text-lg font-semibold">Billing & Limits</h2>

      <Input label="Platform Commission (%)" value="2.5" />
      <Input label="Minimum Investment (₹)" value="5000" />
      <Input label="Maximum Investment (₹)" value="5000000" />
    </div>
  );
}
