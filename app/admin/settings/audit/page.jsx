export default function AuditLogs() {
  return (
    <div className="bg-[#0B1228]/70 border border-white/10 rounded-xl p-6">
      <h2 className="text-lg font-semibold mb-4">Audit & Logs</h2>

      <table className="w-full text-sm">
        <thead className="text-slate-400">
          <tr>
            <th className="text-left py-2">Action</th>
            <th>User</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-t border-white/5">
            <td className="py-2">Updated Payout Limits</td>
            <td>Admin</td>
            <td>15 Feb 2024</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
