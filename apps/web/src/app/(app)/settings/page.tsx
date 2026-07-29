import { EmptyState } from "@/components/common/EmptyState";
import { PageTransition } from "@/components/dashboard/PageTransition";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Settings"
};

export default function SettingsPage() {
  return (
    <PageTransition>
      <EmptyState title="Settings" description="Settings are a UI placeholder only for now." />
    </PageTransition>
  );
}
