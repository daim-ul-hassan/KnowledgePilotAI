import { Badge } from "./Badge";

export function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 py-10 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-400/10 text-sm font-semibold text-cyan-300">
              KP
            </div>
            <div>
              <p className="font-semibold text-white">KnowledgePilot AI</p>
              <p className="text-sm text-slate-400">
                Your AI workspace for understanding, studying, and analyzing documents.
              </p>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-3 text-sm text-slate-400 sm:items-end">
          <Badge>GitHub</Badge>
          <a
            href="https://github.com/daim-ul-hassan/KnowledgePilotAI"
            target="_blank"
            rel="noreferrer"
            className="text-slate-200 transition hover:text-white"
          >
            github.com/daim-ul-hassan/KnowledgePilotAI
          </a>
          <p>© 2026 KnowledgePilot AI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

