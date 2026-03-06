import Toggle from "../../components/settings/Toggle";

export default function NotificationSettings() {
  const items = [
    "New Deal Created",
    "KYC Approved",
    "Payout Initiated",
    "Compliance Flag Raised",
  ];

  return (
    <div className="bg-[#0B1228]/70 border border-white/10 rounded-xl p-6">
      <h2 className="text-lg font-semibold mb-4">Notifications</h2>

      {items.map((item) => (
        <Toggle
          key={item}
          title={item}
          description="Send email & system notification"
        />
      ))}
    </div>
  );
}
