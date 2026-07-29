import type { SectionProps } from "./types";

export function Section({ id, eyebrow, title, description, children }: SectionProps) {
  return (
    <section id={id} className="mx-auto max-w-7xl px-6 lg:px-8">
      <div className="max-w-2xl">
        {eyebrow ? <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">{eyebrow}</p> : null}
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">{title}</h2>
        {description ? <p className="mt-4 text-base leading-8 text-slate-300">{description}</p> : null}
      </div>
      {children}
    </section>
  );
}

