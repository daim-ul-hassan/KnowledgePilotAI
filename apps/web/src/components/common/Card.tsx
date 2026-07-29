import type { HTMLAttributes } from "react";

export function Card({ className = "", ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`rounded-3xl border border-white/10 bg-white/5 shadow-lg shadow-black/10 ${className}`}
      {...props}
    />
  );
}

