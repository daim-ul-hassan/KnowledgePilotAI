export function SkeletonCards() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {[1, 2].map((item) => (
        <div key={item} className="h-40 animate-pulse rounded-3xl border border-white/10 bg-white/5" />
      ))}
    </div>
  );
}

