"use client";

import { motion } from "framer-motion";
import { Section } from "./Section";

const steps = [
  "Upload documents",
  "AI indexes automatically",
  "Ask questions or use AI tools",
  "Export results"
];

export function HowItWorks() {
  return (
    <Section
      id="how-it-works"
      eyebrow="How It Works"
      title="Simple steps from upload to export."
    >
      <div className="mt-8 grid gap-4 lg:grid-cols-[0.8fr_1.2fr]">
        <div />
        <div className="grid gap-4">
          {steps.map((step, index) => (
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 px-5 py-4"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-cyan-400/15 text-sm font-semibold text-cyan-300">
                0{index + 1}
              </span>
              <p className="text-slate-200">{step}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}

