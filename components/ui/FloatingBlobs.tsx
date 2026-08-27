"use client";

export default function FloatingBlobs() {
  return (
    <>
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">

        <div className="absolute left-[-10%] top-[10%] h-96 w-96 animate-pulse rounded-full bg-violet-600/20 blur-[120px]" />

        <div className="absolute right-[-10%] top-[30%] h-[500px] w-[500px] animate-pulse rounded-full bg-fuchsia-500/15 blur-[150px]" />

        <div className="absolute bottom-[-15%] left-1/2 h-[420px] w-[420px] -translate-x-1/2 animate-pulse rounded-full bg-indigo-500/20 blur-[150px]" />

      </div>
    </>
  );
}