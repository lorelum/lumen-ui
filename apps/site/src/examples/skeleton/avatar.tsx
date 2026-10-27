import { Skeleton } from "@lorelum/lumen-ui/components/skeleton";

export default function SkeletonAvatar() {
  return (
    <div
      aria-busy="true"
      aria-label="正在加载成员信息"
      className="flex w-full max-w-sm items-center gap-4"
    >
      <Skeleton className="size-12 rounded-full" />
      <div className="min-w-0 flex-1 space-y-3">
        <Skeleton className="w-1/2" />
        <Skeleton className="h-3 w-4/5" />
      </div>
    </div>
  );
}
