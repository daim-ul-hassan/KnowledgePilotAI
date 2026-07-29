import { Section } from "./Section";

const trustBadges = ["Powered by Gemini AI", "LangChain", "FastAPI", "Next.js", "FAISS"];

export function TrustSection() {
  return (
    <Section
      title="Trusted stack for a production-ready MVP."
      description="A clear foundation designed around modern document intelligence tooling."
    >
      <div className="mt-8 flex flex-wrap gap-3">
        {trustBadges.map((badge) => (
          <span
            key={badge}
            className="inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200"
          >
            {badge}
          </span>
        ))}
      </div>
    </Section>
  );
}

