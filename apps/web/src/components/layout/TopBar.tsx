"use client";

import { usePathname } from "next/navigation";
import { PageHeader } from "@/components/layout/PageHeader";
import { appName } from "@/components/common/constants";

export function TopBar() {
  const pathname = usePathname();
  const titleMap: Record<string, string> = {
    "/app": "Dashboard",
    "/workspace": "Workspace",
    "/upload": "Upload",
    "/chat": "Chat",
    "/ai-tools": "AI Tools",
    "/recent-documents": "Recent Documents",
    "/settings": "Settings"
  };
  const title = titleMap[pathname] ?? "Dashboard";

  return (
    <PageHeader title={title} breadcrumb={appName} />
  );
}
