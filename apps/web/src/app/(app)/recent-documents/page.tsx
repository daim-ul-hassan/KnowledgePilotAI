import { EmptyState } from "@/components/common/EmptyState";
import { PageTransition } from "@/components/dashboard/PageTransition";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Recent Documents"
};

export default function RecentDocumentsPage() {
  return (
    <PageTransition>
      <EmptyState title="Recent Documents" description="Recent document history will appear here." />
    </PageTransition>
  );
}
