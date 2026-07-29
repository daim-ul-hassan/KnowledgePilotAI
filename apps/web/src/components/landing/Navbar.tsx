"use client";

import type { AnchorHTMLAttributes } from "react";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "./Button";

function NavLink({
  href,
  children,
  ...props
}: { href: string; children: React.ReactNode } & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a className="text-sm text-slate-300 transition hover:text-white" href={href} {...props}>
      {children}
    </a>
  );
}

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/75 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <a href="#" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-400/10 text-sm font-semibold text-cyan-300">
            KP
          </div>
          <div>
            <p className="text-sm font-semibold tracking-wide text-white">KnowledgePilot AI</p>
            <p className="text-xs text-slate-400">Document intelligence workspace</p>
          </div>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          <NavLink href="#features">Features</NavLink>
          <NavLink href="#tools">AI Tools</NavLink>
          <NavLink href="#how-it-works">How It Works</NavLink>
          <NavLink href="https://github.com/daim-ul-hassan/KnowledgePilotAI" target="_blank">
            GitHub
          </NavLink>
          <Button href="#hero">Get Started</Button>
        </div>

        <button
          type="button"
          aria-label="Open menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((value) => !value)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 md:hidden"
        >
          <span className="flex flex-col gap-1.5">
            <span className="h-0.5 w-5 rounded-full bg-white" />
            <span className="h-0.5 w-5 rounded-full bg-white" />
            <span className="h-0.5 w-5 rounded-full bg-white" />
          </span>
        </button>
      </div>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t border-white/10 px-6 py-4 md:hidden"
          >
            <div className="flex flex-col gap-4 text-sm">
              <NavLink href="#features">Features</NavLink>
              <NavLink href="#tools">AI Tools</NavLink>
              <NavLink href="#how-it-works">How It Works</NavLink>
              <NavLink href="https://github.com/daim-ul-hassan/KnowledgePilotAI" target="_blank">
                GitHub
              </NavLink>
              <Button href="#hero" className="text-center">
                Get Started
              </Button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </nav>
  );
}
