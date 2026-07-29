"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/common/Card";
import { EmptyState } from "@/components/common/EmptyState";
import { SectionHeader } from "@/components/common/SectionHeader";
import { useLocalStorageState } from "@/hooks/useLocalStorageState";
import { ChatComposer } from "./ChatComposer";
import { ConversationSidebar } from "./ConversationSidebar";
import { CitationCard } from "./CitationCard";
import { MessageBubble } from "./MessageBubble";

const suggestedQuestions = ["Summarize the document", "Find key obligations", "Explain this clause"];

export function ChatWorkspace() {
  const [activeConversation, setActiveConversation] = useLocalStorageState("kp-active-conversation", "c1");
  const conversations = useLocalStorageState("kp-chat-history", [
    { id: "c1", title: "Contract review", pinned: true },
    { id: "c2", title: "Study session" }
  ])[0];

  return (
    <div className="grid gap-6 xl:grid-cols-[0.35fr_1.25fr_0.65fr]">
      <ConversationSidebar conversations={conversations} activeId={activeConversation} onSelect={setActiveConversation} />
      <div className="space-y-6">
        <Card className="p-6">
          <SectionHeader eyebrow="Chat" title="Workspace conversation" description="Current session chat with citations and markdown-ready responses." />
          <div className="mt-6 space-y-4">
            <div className="text-xs text-slate-400">Today, 10:24 AM</div>
            <MessageBubble role="user">What are the main risks in this file?</MessageBubble>
            <div className="text-xs text-slate-400">Today, 10:25 AM</div>
            <MessageBubble role="assistant">
              <div className="space-y-3">
                <p>Here is a concise summary with citations.</p>
                <pre className="overflow-x-auto rounded-2xl bg-slate-950/90 p-3 text-xs text-cyan-200">
                  <code>risk_level = "medium"</code>
                </pre>
              </div>
            </MessageBubble>
          </div>
        </Card>
        <ChatComposer />
      </div>

      <div className="space-y-6">
        <Card className="p-6">
          <SectionHeader eyebrow="Sources" title="Citation cards" />
          <div className="mt-5 space-y-3">
            <CitationCard filename="Sample Contract.pdf" snippet="Page 4: Relevant clause placeholder." />
          </div>
        </Card>
        <Card className="p-6">
          <SectionHeader eyebrow="Workspace" title="Selectors" />
          <div className="mt-4 grid gap-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-300">Document selector</div>
            <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-300">Workspace selector</div>
          </div>
        </Card>
        <Card className="p-6">
          <SectionHeader eyebrow="Suggestions" title="Suggested questions" />
          <div className="mt-4 flex flex-wrap gap-3">
            {suggestedQuestions.map((item) => (
              <motion.button key={item} whileHover={{ y: -2 }} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200" aria-label={item}>
                {item}
              </motion.button>
            ))}
          </div>
        </Card>
        <EmptyState title="No active typing" description="Chat history appears here for this session." />
      </div>
    </div>
  );
}
