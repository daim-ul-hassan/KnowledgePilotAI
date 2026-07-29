"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/common/Button";
import { navigationItems } from "@/components/common/constants";
import { AppLogo } from "@/components/layout/AppLogo";
import { NavItem } from "@/components/layout/NavItem";

export function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside className={`hidden border-r border-white/10 bg-slate-950/80 md:flex ${collapsed ? "w-20" : "w-72"} flex-col`}>
      <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-5">
        <AppLogo collapsed={collapsed} />
        <Button variant="ghost" onClick={() => setCollapsed((value) => !value)} aria-label="Toggle sidebar">
          {collapsed ? ">" : "<"}
        </Button>
      </div>

      <nav className="flex flex-1 flex-col gap-2 px-3 py-4">
        {navigationItems.map((item) => {
          const active = pathname === item.href;
          return <NavItem key={item.href} item={item} active={active} collapsed={collapsed} />;
        })}
      </nav>
    </aside>
  );
}

