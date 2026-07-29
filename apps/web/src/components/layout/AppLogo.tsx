import Link from "next/link";
import { appName } from "@/components/common/constants";

export function AppLogo({ collapsed = false }: { collapsed?: boolean }) {
  return (
    <Link href="/app" className="flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-400/10 text-sm font-semibold text-cyan-300">
        KP
      </div>
      {!collapsed ? (
        <div>
          <p className="text-sm font-semibold text-white">{appName}</p>
          <p className="text-xs text-slate-400">Workspace</p>
        </div>
      ) : null}
    </Link>
  );
}

