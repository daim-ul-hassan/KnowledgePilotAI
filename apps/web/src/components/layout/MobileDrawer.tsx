"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/common/Button";
import { navigationItems } from "@/components/common/constants";
import { AppLogo } from "@/components/layout/AppLogo";

export function MobileDrawer() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-white/10 bg-slate-950/90 px-4 py-4 md:hidden">
      <div className="flex items-center justify-between">
        <AppLogo />
        <Button
          variant="secondary"
          aria-label="Toggle mobile navigation"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </Button>
      </div>
      {open ? (
        <div className="mt-4 grid gap-2">
          {navigationItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-2xl px-4 py-3 text-sm transition ${
                  active ? "bg-cyan-400/10 text-cyan-200" : "bg-white/5 text-slate-300"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}

