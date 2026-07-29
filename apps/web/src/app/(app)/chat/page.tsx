import type { Metadata } from "next";
import { ChatWorkspace } from "@/components/chat/ChatWorkspace";
import { PageTransition } from "@/components/dashboard/PageTransition";

export const metadata: Metadata = { title: "Chat" };

export default function ChatPage() {
  return (
    <PageTransition>
      <ChatWorkspace />
    </PageTransition>
  );
}
