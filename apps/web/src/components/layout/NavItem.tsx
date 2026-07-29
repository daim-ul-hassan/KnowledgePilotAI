import Link from "next/link";
import type { NavItemConfig } from "@/components/common/constants";

export function NavItem({
  item,
  active,
  collapsed
}: {
  item: NavItemConfig;
  active: boolean;
  collapsed?: boolean;
}) {
  const Icon = item.icon;

  return (
    <Link
      href={item.href}
      aria-label={item.label}
      className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-sm transition hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/70 ${
        active ? "bg-cyan-400/10 text-cyan-200 ring-1 ring-cyan-400/20" : "text-slate-300"
      }`}
    >
      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
      {!collapsed ? <span>{item.label}</span> : null}
    </Link>
  );
}

