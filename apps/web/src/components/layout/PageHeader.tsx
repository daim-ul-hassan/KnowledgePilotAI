import { Button } from "@/components/common/Button";
import { SearchBar } from "@/components/layout/SearchBar";
import { ThemeToggle } from "@/components/layout/ThemeToggle";

export function PageHeader({ title, breadcrumb }: { title: string; breadcrumb: string }) {
  return (
    <header className="border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
      <div className="flex flex-col gap-4 px-4 py-4 sm:px-6 lg:px-8 xl:flex-row xl:items-center xl:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">{breadcrumb}</p>
          <h1 className="mt-2 text-xl font-semibold text-white">{title}</h1>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <SearchBar />
          <ThemeToggle />
          <Button variant="secondary" aria-label="Workspace actions">
            Actions
          </Button>
        </div>
      </div>
    </header>
  );
}

