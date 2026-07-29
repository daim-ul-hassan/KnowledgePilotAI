import { SkeletonCards } from "@/components/dashboard/SkeletonCards";

export default function Loading() {
  return (
    <div className="space-y-6">
      <div className="h-10 w-48 animate-pulse rounded-full bg-white/5" />
      <SkeletonCards />
    </div>
  );
}
