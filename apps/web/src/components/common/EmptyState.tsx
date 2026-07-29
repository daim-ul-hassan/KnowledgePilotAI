export function EmptyState({ title, description }: { title: string; description: string }) {
  return (
    <div className="flex min-h-56 flex-col items-center justify-center rounded-3xl border border-dashed border-white/10 bg-white/5 px-6 py-10 text-center">
      <div className="mb-4 h-14 w-14 rounded-2xl border border-cyan-400/20 bg-cyan-400/10" />
      <h3 className="text-lg font-semibold text-white">{title}</h3>
      <p className="mt-2 max-w-sm text-sm leading-6 text-slate-300">{description}</p>
    </div>
  );
}

