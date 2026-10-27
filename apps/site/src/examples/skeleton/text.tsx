import { Skeleton } from "@lorelum/lumen-ui/components/skeleton";

export default function SkeletonText() {
  return (
    <div aria-busy="true" aria-label="正在加载摘要" className="w-full max-w-sm space-y-3">
      <Skeleton className="mb-5 h-5 w-2/5" />
      <Skeleton />
      <Skeleton />
      <Skeleton className="w-3/4" />
    </div>
  );
}
