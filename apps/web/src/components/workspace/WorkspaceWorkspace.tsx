"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/common/Button";
import { Card } from "@/components/common/Card";
import { ConfirmationDialog } from "@/components/common/ConfirmationDialog";
import { EmptyState } from "@/components/common/EmptyState";
import { Modal } from "@/components/common/Modal";
import { SectionHeader } from "@/components/common/SectionHeader";
import { useLocalStorageState } from "@/hooks/useLocalStorageState";

type WorkspaceDocument = {
  id: string;
  name: string;
  type: string;
  updatedAt: string;
};

type Conversation = {
  id: string;
  title: string;
  pinned?: boolean;
};

const initialDocuments: WorkspaceDocument[] = [
  { id: "1", name: "Sample Contract.pdf", type: "pdf", updatedAt: "2m ago" },
  { id: "2", name: "Research Notes.docx", type: "docx", updatedAt: "15m ago" },
  { id: "3", name: "Transcript.txt", type: "txt", updatedAt: "1h ago" }
];

const initialChats: Conversation[] = [
  { id: "c1", title: "Contract review", pinned: true },
  { id: "c2", title: "Study session" }
];

export function WorkspaceWorkspace() {
  const [documents, setDocuments] = useLocalStorageState("kp-documents", initialDocuments);
  const [conversations] = useLocalStorageState("kp-conversations", initialChats);
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [activeDocument, setActiveDocument] = useState<WorkspaceDocument | null>(documents[0] ?? null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);

  const filteredDocuments = useMemo(
    () =>
      documents.filter((document) => {
        const matchesQuery = document.name.toLowerCase().includes(query.toLowerCase());
        const matchesType = typeFilter === "all" || document.type === typeFilter;
        return matchesQuery && matchesType;
      }),
    [documents, query, typeFilter]
  );

  const stats = [
    { label: "Documents", value: documents.length },
    { label: "Conversations", value: conversations.length },
    { label: "Selected", value: selectedIds.length }
  ];

  function removeDocument(documentId: string) {
    setDocuments((current) => current.filter((item) => item.id !== documentId));
    setSelectedIds((current) => current.filter((item) => item !== documentId));
    setConfirmOpen(false);
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
      <div className="space-y-6">
        <Card className="p-6">
          <SectionHeader
            eyebrow="Workspace"
            title="Documents and conversations"
            description="Search, filter, reorder, and manage your current workspace session locally."
          />
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                <p className="text-sm text-slate-400">{stat.label}</p>
                <p className="mt-1 text-xl font-semibold text-white">{stat.value}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <SectionHeader title="Recent documents" />
            <div className="flex flex-wrap gap-3">
              <input
                aria-label="Search uploaded documents"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white outline-none"
                placeholder="Search uploaded documents"
              />
              <select
                aria-label="Filter by file type"
                value={typeFilter}
                onChange={(event) => setTypeFilter(event.target.value)}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white outline-none"
              >
                <option value="all">All</option>
                <option value="pdf">PDF</option>
                <option value="docx">DOCX</option>
                <option value="txt">TXT</option>
              </select>
              <Button variant="secondary" aria-label="Export workspace" onClick={() => setExportOpen(true)}>
                Export
              </Button>
            </div>
          </div>
          <div className="mt-5 space-y-3">
            {filteredDocuments.length ? (
              filteredDocuments.map((document) => (
                <motion.div
                  key={document.id}
                  whileHover={{ y: -2 }}
                  className={`flex flex-col gap-3 rounded-2xl border px-4 py-4 sm:flex-row sm:items-center sm:justify-between ${
                    activeDocument?.id === document.id
                      ? "border-cyan-400/30 bg-cyan-400/10"
                      : "border-white/10 bg-white/5"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveDocument(document)}
                    className="text-left"
                    aria-label={`Preview ${document.name}`}
                  >
                    <p className="font-medium text-white">{document.name}</p>
                    <p className="text-sm text-slate-400">
                      {document.type.toUpperCase()} • {document.updatedAt}
                    </p>
                  </button>
                  <div className="flex flex-wrap gap-2">
                    <Button variant="secondary" aria-label={`Rename ${document.name}`}>
                      Rename
                    </Button>
                    <Button
                      variant="ghost"
                      aria-label={`Delete ${document.name}`}
                      onClick={() => setConfirmOpen(true)}
                    >
                      Delete
                    </Button>
                  </div>
                </motion.div>
              ))
            ) : (
              <EmptyState title="No documents found" description="Try another search or file type filter." />
            )}
          </div>
        </Card>

        <Card className="p-6">
          <SectionHeader title="Recent chats" />
          <div className="mt-5 space-y-3">
            {conversations.map((conversation) => (
              <div
                key={conversation.id}
                className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
              >
                <div>
                  <p className="font-medium text-white">{conversation.title}</p>
                  <p className="text-xs text-slate-400">{conversation.pinned ? "Pinned" : "Session"}</p>
                </div>
                <div className="flex gap-2">
                  <Button variant="secondary" aria-label={`Rename conversation ${conversation.title}`}>
                    Rename
                  </Button>
                  <Button variant="ghost" aria-label={`Delete conversation ${conversation.title}`}>
                    Delete
                  </Button>
                  <Button variant="ghost" aria-label={`Pin conversation ${conversation.title}`}>
                    Pin
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="space-y-6">
        <Card className="p-6">
          <SectionHeader title="Document preview" description="Preview the currently selected document." />
          {activeDocument ? (
            <div className="mt-5 rounded-3xl border border-white/10 bg-slate-950/70 p-5">
              <p className="text-sm text-cyan-300">{activeDocument.type.toUpperCase()}</p>
              <h3 className="mt-2 text-lg font-semibold text-white">{activeDocument.name}</h3>
              <div className="mt-4 h-56 rounded-2xl border border-dashed border-white/10 bg-white/5" />
            </div>
          ) : (
            <EmptyState title="No preview selected" description="Select a document to preview it here." />
          )}
        </Card>

        <Card className="p-6">
          <SectionHeader title="Workspace statistics" />
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {[
              "Pinned conversations",
              "Multi-select enabled",
              "Drag and drop ordering",
              "Local session persistence"
            ].map((item) => (
              <div key={item} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200">
                {item}
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <SectionHeader title="Multi-select" />
          <div className="mt-4 flex flex-wrap gap-3">
            {documents.map((document) => (
              <Button
                key={document.id}
                variant={selectedIds.includes(document.id) ? "primary" : "secondary"}
                aria-label={`Select ${document.name}`}
                onClick={() =>
                  setSelectedIds((current) =>
                    current.includes(document.id)
                      ? current.filter((item) => item !== document.id)
                      : [...current, document.id]
                  )
                }
              >
                {document.name}
              </Button>
            ))}
          </div>
        </Card>
      </div>

      <Modal
        open={exportOpen}
        title="Export options"
        description="Export as Markdown, PDF, or TXT."
        onClose={() => setExportOpen(false)}
      >
        <div className="flex flex-wrap gap-3">
          <Button aria-label="Export as Markdown">Markdown</Button>
          <Button variant="secondary" aria-label="Export as PDF">PDF</Button>
          <Button variant="secondary" aria-label="Export as TXT">TXT</Button>
        </div>
      </Modal>
      <ConfirmationDialog
        open={confirmOpen}
        title="Delete document?"
        description="This action only affects the local workspace session."
        confirmLabel="Delete"
        onConfirm={() => activeDocument && removeDocument(activeDocument.id)}
        onClose={() => setConfirmOpen(false)}
      />
    </div>
  );
}

