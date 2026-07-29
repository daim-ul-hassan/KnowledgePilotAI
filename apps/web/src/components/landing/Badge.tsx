import type { HTMLAttributes } from "react";

type Props = HTMLAttributes<HTMLSpanElement> & {
  tone?: "default" | "accent";
};

export function Badge({ tone = "default", className = "", ...props }: Props) {
  const toneClass =
    tone === "accent"
      ? "border-cyan-400/20 bg-cyan-400/10 text-cyan-200"
      : "border-white/10 bg-white/5 text-slate-200";

  return (
    <span
      className={`inline-flex rounded-full border px-4 py-2 text-sm ${toneClass} ${className}`}
      {...props}
    />
  );
}

