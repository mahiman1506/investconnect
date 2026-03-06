export default function RolesSettings() {
  const roles = ["Admin", "Compliance", "Finance", "Support"];

  return (
    <div className="bg-[#0B1228]/70 border border-white/10 rounded-xl p-6">
      <h2 className="text-lg font-semibold mb-4">Roles & Permissions</h2>

      {roles.map((role) => (
        <div
          key={role}
          className="flex items-center justify-between py-3 border-b border-white/5"
        >
          <span>{role}</span>
          <div className="flex gap-4">
            <Permission label="Read" />
            <Permission label="Write" />
            <Permission label="Approve" />
          </div>
        </div>
      ))}
    </div>
  );
}

const Permission = ({ label }) => (
  <label className="flex items-center gap-2 text-sm">
    <input type="checkbox" className="accent-emerald-500" />
    {label}
  </label>
);
