"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/common/Button";
import { Card } from "@/components/common/Card";
import { EmptyState } from "@/components/common/EmptyState";
import { SectionHeader } from "@/components/common/SectionHeader";

type UploadItem = {
  name: string;
  size: string;
  status: "queued" | "processing" | "success" | "error";
};

const allowedTypes = [".pdf", ".docx", ".txt"];

export function UploadWorkspace() {
  const queue: UploadItem[] = [
    { name: "Sample Contract.pdf", size: "1.2 MB", status: "processing" },
    { name: "Meeting Notes.txt", size: "48 KB", status: "queued" }
  ];

  const hasFiles = queue.length > 0;
  const validationHint = useMemo(() => `Accepted types: ${allowedTypes.join(", ")}`, []);

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <SectionHeader
          eyebrow="Upload"
          title="Drag and drop documents"
          description={validationHint}
        />
        <div
          tabIndex={0}
          role="button"
          aria-label="Upload documents"
          className="mt-6 flex min-h-56 flex-col items-center justify-center rounded-3xl border border-dashed border-white/15 bg-slate-950/70 px-6 text-center outline-none transition hover:border-cyan-400/30 focus-visible:ring-2 focus-visible:ring-cyan-300/70"
        >
          <div className="mb-4 h-16 w-16 rounded-2xl border border-cyan-400/20 bg-cyan-400/10" />
          <p className="text-lg font-semibold text-white">Drop files here or browse</p>
          <p className="mt-2 max-w-md text-sm leading-6 text-slate-300">
            Upload PDFs, DOCX files, or plain text documents to build your workspace.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button aria-label="Choose files">Choose files</Button>
            <Button variant="secondary" aria-label="Clear upload queue">
              Clear queue
            </Button>
          </div>
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
        <Card className="p-6">
          <SectionHeader title="Upload queue" />
          <div className="mt-5 space-y-3">
            {hasFiles ? (
              queue.map((file) => (
                <motion.div
                  key={file.name}
                  whileHover={{ y: -2 }}
                  className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <p className="font-medium text-white">{file.name}</p>
                    <p className="text-sm text-slate-400">{file.size}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="rounded-full border border-white/10 bg-slate-950/70 px-3 py-1 text-xs text-slate-300">
                      {file.status}
                    </span>
                    <Button variant="secondary" aria-label={`Retry upload for ${file.name}`}>
                      Retry
                    </Button>
                    <Button variant="ghost" aria-label={`Delete ${file.name}`}>
                      Delete
                    </Button>
                  </div>
                </motion.div>
              ))
            ) : (
              <EmptyState title="No files queued" description="Add documents to start processing." />
            )}
          </div>
        </Card>

        <Card className="p-6">
          <SectionHeader title="Processing" />
          <div className="mt-5 space-y-4">
            <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4">
              <p className="text-sm text-slate-400">Status</p>
              <p className="mt-1 text-lg font-semibold text-cyan-300">Indexing in progress</p>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-2/3 rounded-full bg-cyan-400" />
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-sm text-slate-300">
              Success and error toasts will appear here during upload events.
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
