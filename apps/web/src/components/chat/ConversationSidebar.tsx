"use client";

import { Card } from "@/components/common/Card";
import { Button } from "@/components/common/Button";

export function ConversationSidebar({
  conversations,
  activeId,
  onSelect
}: {
  conversations: { id: string; title: string; pinned?: boolean }[];
  activeId: string;
  onSelect: (id: string) => void;
}) {
  return (
    <Card className="p-4">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-white">Conversations</p>
        <Button variant="secondary" aria-label="New conversation">New</Button>
      </div>
      <div className="mt-4 space-y-2">
        {conversations.map((conversation) => (
          <button key={conversation.id} onClick={() => onSelect(conversation.id)} className={`w-full rounded-2xl px-4 py-3 text-left text-sm ${activeId === conversation.id ? "bg-cyan-400/10 text-cyan-200" : "bg-white/5 text-slate-300"}`} aria-label={conversation.title}>
            {conversation.title}
          </button>
        ))}
      </div>
    </Card>
  );
}

