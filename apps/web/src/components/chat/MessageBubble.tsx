import type { ReactNode } from "react";
import { Card } from "@/components/common/Card";

export function MessageBubble({
  role,
  children
}: {
  role: "user" | "assistant";
  children: ReactNode;
}) {
  return (
    <div className={`flex ${role === "user" ? "justify-end" : "justify-start"}`}>
      <Card
        className={`max-w-[90%] px-4 py-3 sm:max-w-[80%] ${
          role === "user" ? "bg-cyan-400/10" : "bg-white/5"
        }`}
      >
        {children}
      </Card>
    </div>
  );
}

