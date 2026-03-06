export default function Toggle({ title, description }) {
  return (
    <div className="flex items-center justify-between border border-white/10 rounded-lg p-4">
      <div>
        <p className="font-medium">{title}</p>
        <p className="text-xs text-slate-400">{description}</p>
      </div>
      <input
        type="checkbox"
        className="h-5 w-5 accent-emerald-500 cursor-pointer"
      />
    </div>
  );
}
