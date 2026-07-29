import { AIProductivityWorkspace } from "@/components/tools/AIProductivityWorkspace";
import { PageTransition } from "@/components/dashboard/PageTransition";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Tools"
};

export default function AIToolsPage() {
  return (
    <PageTransition>
      <AIProductivityWorkspace />
    </PageTransition>
  );
}
