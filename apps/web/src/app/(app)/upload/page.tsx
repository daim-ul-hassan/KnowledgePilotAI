import { PageTransition } from "@/components/dashboard/PageTransition";
import type { Metadata } from "next";
import { UploadWorkspace } from "@/components/upload/UploadWorkspace";

export const metadata: Metadata = {
  title: "Upload"
};

export default function UploadPage() {
  return (
    <PageTransition>
      <UploadWorkspace />
    </PageTransition>
  );
}
