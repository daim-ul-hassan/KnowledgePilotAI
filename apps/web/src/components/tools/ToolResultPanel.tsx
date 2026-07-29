"use client";

import { Card } from "@/components/common/Card";
import { Button } from "@/components/common/Button";

export function ToolResultPanel({
  title,
  content
}: {
  title: string;
  content: string;
}) {
  return (
    <Card className="p-6">
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-lg font-semibold text-white">{title}</h3>
        <div className="flex gap-2">
          <Button variant="secondary" aria-label="Copy result">
            Copy
          </Button>
          <Button variant="secondary" aria-label="Download result as Markdown">
            Markdown
          </Button>
        </div>
      </div>
      <div className="mt-5 min-h-52 rounded-3xl border border-white/10 bg-slate-950/70 p-4 text-sm leading-7 text-slate-300">
        {content}
      </div>
    </Card>
  );
}

