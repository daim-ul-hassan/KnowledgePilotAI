"use client";

import { Button } from "@/components/common/Button";

export function ChatComposer() {
  return (
    <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-4">
      <textarea
        aria-label="Chat message"
        className="min-h-28 w-full resize-none rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-white outline-none placeholder:text-slate-500"
        placeholder="Ask about your documents..."
      />
      <div className="mt-4 flex items-center justify-between gap-3">
        <Button variant="secondary" aria-label="Clear chat">Clear chat</Button>
        <Button aria-label="Send chat message">Send</Button>
      </div>
    </div>
  );
}

