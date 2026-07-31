import type { ComponentType, ReactNode, SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export type NavItemConfig = {
  href: string;
  label: string;
  icon: ComponentType<IconProps>;
};

export const appName = "KnowledgePilot AI";
export const appTagline = "Your AI workspace for understanding, studying, and analyzing documents.";

const baseIcon = (paths: ReactNode) =>
  function Icon(props: IconProps) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
        {paths}
      </svg>
    );
  };

export const HomeIcon = baseIcon(<path d="M3 11.5 12 4l9 7.5" />);
export const WorkspaceIcon = baseIcon(
  <>
    <path d="M4 6h16v12H4z" />
    <path d="M8 10h8" />
  </>
);
export const UploadIcon = baseIcon(
  <>
    <path d="M12 16V6" />
    <path d="m8 10 4-4 4 4" />
    <path d="M5 18h14" />
  </>
);
export const ChatIcon = baseIcon(
  <>
    <path d="M5 6h14v9H9l-4 4z" />
  </>
);
export const ToolsIcon = baseIcon(
  <>
    <path d="M9 4h6l1 5-4 11-4-11z" />
  </>
);
export const DocsIcon = baseIcon(
  <>
    <path d="M7 3h7l4 4v14H7z" />
    <path d="M14 3v5h5" />
  </>
);
export const SettingsIcon = baseIcon(
  <>
    <circle cx="12" cy="12" r="3" />
    <path d="M19 12h2M3 12h2M12 19v2M12 3v2M17 17l1.5 1.5M5.5 5.5 7 7M17 7l1.5-1.5M5.5 18.5 7 17" />
  </>
);

export const navigationItems: NavItemConfig[] = [
  { href: "/app", label: "Dashboard", icon: HomeIcon },
  { href: "/workspace", label: "Workspace", icon: WorkspaceIcon },
  { href: "/upload", label: "Upload", icon: UploadIcon },
  { href: "/chat", label: "Chat", icon: ChatIcon },
  { href: "/ai-tools", label: "AI Tools", icon: ToolsIcon },
  { href: "/recent-documents", label: "Recent Documents", icon: DocsIcon },
  { href: "/settings", label: "Settings", icon: SettingsIcon }
];

export const aiTools = [
  "AI Chat",
  "Study Assistant",
  "Summarizer",
  "Flashcards",
  "Quiz Generator",
  "Compare Documents",
  "Legal Review",
  "Explain",
  "Export"
];

export const toolGroups = [
  {
    title: "Study Assistant",
    tools: ["Explain selected text", "Generate chapter summaries", "Generate study notes", "Flashcards", "Quiz Generator", "Practice Questions"]
  },
  {
    title: "Document Tools",
    tools: ["One-click Summarizer", "Explain Like I'm 10", "Key Points", "Action Items", "Translate", "Rewrite in Simple Language"]
  },
  {
    title: "Legal Review",
    tools: ["Explain clauses", "Highlight risks", "Extract obligations", "Detect important dates", "Detect missing clauses", "Simplify legal language"]
  },
  {
    title: "Compare Documents",
    tools: ["Compare two uploaded documents", "Highlight differences", "Show added/removed sections", "AI summary of differences"]
  }
];

export const dashboardQuickActions = ["Upload files", "Open chat", "Summarize", "Compare", "Export"];
export const dashboardRecentDocs = ["Q3 Report.pdf", "Lease Agreement.docx", "Study Notes.pdf"];
export const dashboardRecentChats = ["Financial summary", "Legal review", "Flashcards"];
