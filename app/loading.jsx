"use client";

export default function Loading() {
  return (
    <div className="flex items-center justify-center">
      <div className="relative w-20 h-20 flex items-center justify-center">
        {/* Rotating Orbit */}
        <div className="absolute w-full h-full rounded-full border-[3px] border-green-600 border-t-transparent border-r-transparent animate-spin" />

        {/* Bars */}
        <div className="flex gap-2 z-10 items-end">
          <div className="w-2.5 h-3 bg-green-600 rounded-md animate-grow" />
          <div className="w-2.5 h-3 bg-green-600 rounded-md animate-grow2" />
          <div className="w-2.5 h-3 bg-green-600 rounded-md animate-grow3" />
        </div>
      </div>
    </div>
  );
}
