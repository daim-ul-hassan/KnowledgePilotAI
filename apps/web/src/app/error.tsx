"use client";

export default function Error({ reset }: { reset: () => void }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#050816] px-6 text-white">
      <div className="text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Error</p>
        <h1 className="mt-4 text-3xl font-semibold">Something went wrong</h1>
        <button className="mt-6 rounded-full bg-cyan-400 px-5 py-2 text-slate-950" onClick={reset}>
          Try again
        </button>
      </div>
    </div>
  );
}

