"use client";

import { motion } from "framer-motion";
import { Badge } from "./Badge";
import { Button } from "./Button";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative mx-auto grid max-w-7xl gap-14 px-6 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-28"
    >
      <div className="absolute inset-x-0 top-0 -z-10 h-[700px] bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.18),_transparent_42%)]" />
      <div className="absolute right-0 top-24 -z-10 h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl" />
      <div className="max-w-3xl">
        <Badge tone="accent">Powered by Gemini AI</Badge>
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.04 }}
          className="mt-6 max-w-4xl text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl lg:text-7xl"
        >
          KnowledgePilot AI
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="mt-5 max-w-3xl text-2xl font-medium leading-snug text-slate-100 sm:text-3xl"
        >
          Your AI workspace for understanding, studying, and analyzing documents.
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12 }}
          className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg"
        >
          A premium workspace for multi-document analysis, fast citations, structured study
          workflows, and export-ready outputs in one focused interface.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.16 }}
          className="mt-8 flex flex-col gap-4 sm:flex-row"
        >
          <Button href="#features">Get Started</Button>
          <Button href="#tools" variant="secondary">
            View Demo
          </Button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative"
      >
        <div className="absolute -left-6 top-8 h-24 w-24 rounded-full bg-cyan-400/20 blur-2xl" />
        <div className="rounded-[2rem] border border-white/10 bg-white/5 p-4 shadow-2xl shadow-cyan-950/30 backdrop-blur-xl">
          <div className="rounded-[1.5rem] border border-white/10 bg-slate-950/90 p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Workspace Overview</p>
                <p className="mt-1 text-lg font-semibold text-white">Multi-document dashboard</p>
              </div>
              <Badge tone="accent" className="px-3 py-1 text-xs">
                Live UI preview
              </Badge>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {[
                { title: "Indexed Sources", value: "24", tone: "text-cyan-300" },
                { title: "Citations Ready", value: "128", tone: "text-emerald-300" },
                { title: "Tools Available", value: "9", tone: "text-violet-300" },
                { title: "Fast Retrieval", value: "< 2s", tone: "text-amber-300" }
              ].map((card, index) => (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.08 * index }}
                  className="rounded-2xl border border-white/10 bg-white/5 p-4"
                >
                  <p className="text-sm text-slate-400">{card.title}</p>
                  <p className={`mt-2 text-2xl font-semibold ${card.tone}`}>{card.value}</p>
                </motion.div>
              ))}
            </div>
            <div className="mt-4 rounded-2xl border border-white/10 bg-gradient-to-br from-cyan-400/10 via-white/5 to-transparent p-4">
              <div className="flex items-center justify-between text-sm text-slate-300">
                <span>Recent activity</span>
                <span>Upload • Analyze • Export</span>
              </div>
              <div className="mt-4 space-y-3">
                {["Annual report summary", "Legal brief comparison", "Study flashcards"].map(
                  (item) => (
                    <div
                      key={item}
                      className="flex items-center justify-between rounded-xl bg-slate-950/80 px-4 py-3"
                    >
                      <span className="text-sm text-slate-200">{item}</span>
                      <span className="text-xs text-cyan-300">Ready</span>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

