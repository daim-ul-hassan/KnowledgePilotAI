"use client";

import { motion } from "framer-motion";
import { Section } from "./Section";

const features = [
  "Multi-document Workspace",
  "AI Chat",
  "Semantic Search",
  "Source Citations",
  "Fast Retrieval",
  "Export Responses"
];

export function Features() {
  return (
    <Section
      id="features"
      eyebrow="Features"
      title="Built for serious document work."
      description="Professional document workflows designed for clarity, speed, and trustworthy output."
    >
      <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {features.map((feature, index) => (
          <motion.article
            key={feature}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: index * 0.04 }}
            className="rounded-3xl border border-white/10 bg-white/5 p-6"
          >
            <div className="mb-5 h-11 w-11 rounded-2xl border border-cyan-400/20 bg-cyan-400/10" />
            <h3 className="text-lg font-semibold text-white">{feature}</h3>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}

