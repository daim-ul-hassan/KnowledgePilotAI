"use client";

import { motion } from "framer-motion";
import { Section } from "./Section";

const tools = [
  "AI Chat",
  "Study Assistant",
  "Document Summarizer",
  "Flashcards",
  "Quiz Generator",
  "Compare Documents",
  "Legal Review",
  "Explain Content",
  "Export"
];

export function AITools() {
  return (
    <Section
      id="tools"
      eyebrow="AI Tools"
      title="A focused toolkit for studying and analysis."
      description="Everything is organized for fast, citation-aware document workflows."
    >
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {tools.map((tool, index) => (
          <motion.div
            key={tool}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: index * 0.03 }}
            className="rounded-2xl border border-white/10 bg-slate-950/70 px-5 py-4 text-sm font-medium text-slate-100"
          >
            {tool}
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

