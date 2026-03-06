export default function Input({ value, label }) {
  return (
    <div>
      <label className="text-sm text-slate-400">{label}</label>
      <input
        defaultValue={value}
        className="mt-1 w-full bg-transparent border border-white/10 rounded-lg px-3 py-2"
      />
    </div>
  );
}
