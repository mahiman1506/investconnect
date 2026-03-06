export default function StartupSkeleton() {
  return (
    <div className="animate-pulse rounded-2xl border border-white/10 bg-white/5 p-5">
      <div className="h-4 w-1/2 rounded bg-white/10" />
      <div className="mt-2 h-3 w-1/3 rounded bg-white/10" />

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="h-4 rounded bg-white/10" />
        <div className="h-4 rounded bg-white/10" />
        <div className="h-4 rounded bg-white/10" />
        <div className="h-4 rounded bg-white/10" />
      </div>

      <div className="mt-4 h-10 rounded bg-white/10" />
      <div className="mt-4 h-8 rounded bg-white/10" />
    </div>
  );
}
