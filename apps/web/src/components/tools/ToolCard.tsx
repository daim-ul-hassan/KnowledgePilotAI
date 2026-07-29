"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/common/Button";
import { Card } from "@/components/common/Card";

export function ToolCard({
  title,
  description,
  active,
  onClick
}: {
  title: string;
  description: string;
  active?: boolean;
  onClick?: () => void;
}) {
  return (
    <motion.div
      whileHover={{ y: -3 }}
      role="button"
      tabIndex={0}
      aria-label={title}
      onClick={onClick}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onClick?.();
        }
      }}
      className="text-left outline-none"
    >
      <Card className={`p-5 transition ${active ? "ring-1 ring-cyan-400/30" : ""}`}>
        <h3 className="text-base font-semibold text-white">{title}</h3>
        <p className="mt-2 text-sm leading-6 text-slate-300">{description}</p>
        <div className="mt-4">
          <Button variant="secondary" aria-label={`Open ${title}`}>
            Open
          </Button>
        </div>
      </Card>
    </motion.div>
  );
}
