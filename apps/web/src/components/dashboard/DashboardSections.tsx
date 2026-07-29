import { Card } from "@/components/common/Card";
import { EmptyState } from "@/components/common/EmptyState";
import { SectionHeader } from "@/components/common/SectionHeader";
import { aiTools, dashboardQuickActions, dashboardRecentChats, dashboardRecentDocs } from "@/components/common/constants";

export function DashboardSections() {
  return (
    <div className="space-y-8">
      <Card className="p-6">
        <SectionHeader
          title="Welcome back"
          description="Use the workspace to review documents, organize study sessions, and export results."
        />
        <div className="mt-6 flex flex-wrap gap-3">
          {dashboardQuickActions.map((action) => (
            <span key={action} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200">
              {action}
            </span>
          ))}
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-6">
          <SectionHeader title="Recent documents" />
          <div className="mt-5 space-y-3">
            {dashboardRecentDocs.map((doc) => (
              <div key={doc} className="rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-slate-200">
                {doc}
              </div>
            ))}
          </div>
        </Card>
        <Card className="p-6">
          <SectionHeader title="Recent chats" />
          <div className="mt-5 space-y-3">
            {dashboardRecentChats.map((chat) => (
              <div key={chat} className="rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-slate-200">
                {chat}
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card className="p-6">
        <SectionHeader title="AI tools" />
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {aiTools.map((tool) => (
            <div key={tool} className="rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-4 text-sm font-medium text-slate-100 hover:-translate-y-0.5 hover:border-cyan-400/20 transition">
              {tool}
            </div>
          ))}
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <EmptyState title="No workspace activity yet" description="Your recent documents and chats will appear here." />
        <EmptyState title="No exports yet" description="Generated results can be exported from this panel later." />
      </div>
    </div>
  );
}
