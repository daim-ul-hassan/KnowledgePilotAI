"use client";

import { useMemo, useState } from "react";
import { Card } from "@/components/common/Card";
import { SectionHeader } from "@/components/common/SectionHeader";
import { ToolCard } from "./ToolCard";
import { ToolEmptyState } from "./ToolEmptyState";
import { ToolLoadingState } from "./ToolLoadingState";
import { ToolResultPanel } from "./ToolResultPanel";
import { toolGroups } from "@/components/common/constants";

export function AIProductivityWorkspace() {
  const [activeTool, setActiveTool] = useState("Summarizer");
  const [loading] = useState(false);
  const content = useMemo(
    () => `Generated result for ${activeTool}. This panel is ready for future RAG-backed responses.`,
    [activeTool]
  );

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <SectionHeader
          eyebrow="AI Tools"
          title="AI productivity tools"
          description="Study, document, legal, and comparison tools all reuse the shared retrieval pipeline."
        />
      </Card>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          {toolGroups.map((group) => (
            <Card key={group.title} className="p-6">
              <h3 className="text-lg font-semibold text-white">{group.title}</h3>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {group.tools.map((tool) => (
                  <ToolCard
                    key={tool}
                    title={tool}
                    description="Reusable tool card with hover motion and keyboard-friendly focus."
                    active={activeTool === tool}
                    onClick={() => setActiveTool(tool)}
                  />
                ))}
              </div>
            </Card>
          ))}
        </div>

        <div className="space-y-6">
          {loading ? <ToolLoadingState /> : <ToolResultPanel title={activeTool} content={content} />}
          <ToolEmptyState />
        </div>
      </div>
    </div>
  );
}

