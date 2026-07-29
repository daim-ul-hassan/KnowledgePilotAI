"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { Button } from "./Button";

export function Modal({
  open,
  title,
  description,
  children,
  onClose
}: {
  open: boolean;
  title: string;
  description?: string;
  children: ReactNode;
  onClose: () => void;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 px-4">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-lg rounded-3xl border border-white/10 bg-slate-950 p-6">
        <h2 className="text-xl font-semibold text-white">{title}</h2>
        {description ? <p className="mt-2 text-sm text-slate-300">{description}</p> : null}
        <div className="mt-6">{children}</div>
        <div className="mt-6 flex justify-end">
          <Button variant="secondary" onClick={onClose} aria-label="Close dialog">Close</Button>
        </div>
      </motion.div>
    </div>
  );
}

