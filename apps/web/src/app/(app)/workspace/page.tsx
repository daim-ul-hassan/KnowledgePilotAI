import { PageTransition } from "@/components/dashboard/PageTransition";
import type { Metadata } from "next";
import { WorkspaceWorkspace } from "@/components/workspace/WorkspaceWorkspace";

export const metadata: Metadata = {
  title: "Workspace"
};

export default function WorkspacePage() {
  return (
    <PageTransition>
      <WorkspaceWorkspace />
    </PageTransition>
  );
}
