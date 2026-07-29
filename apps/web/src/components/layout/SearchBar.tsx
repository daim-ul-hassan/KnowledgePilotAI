export function SearchBar() {
  return (
    <label className="flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-400">
      <span aria-hidden="true">Search</span>
      <input
        aria-label="Search documents"
        className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
        placeholder="Search documents"
        type="search"
      />
    </label>
  );
}

