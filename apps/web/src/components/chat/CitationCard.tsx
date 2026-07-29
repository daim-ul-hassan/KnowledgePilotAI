import { Card } from "@/components/common/Card";

export function CitationCard({ filename, snippet }: { filename: string; snippet: string }) {
  return (
    <Card className="px-4 py-3">
      <p className="text-sm font-medium text-white">{filename}</p>
      <p className="mt-2 text-sm leading-6 text-slate-300">{snippet}</p>
    </Card>
  );
}
