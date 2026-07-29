import { DashboardSections } from "@/components/dashboard/DashboardSections";
import { PageTransition } from "@/components/dashboard/PageTransition";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dashboard"
};

export default function DashboardPage() {
  return (
    <PageTransition>
      <DashboardSections />
    </PageTransition>
  );
}
