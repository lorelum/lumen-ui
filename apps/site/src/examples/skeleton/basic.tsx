import { Skeleton } from "@lorelum/lumen-ui/components/skeleton";

export default function SkeletonBasic() {
  return (
    <div aria-busy="true" aria-label="正在加载封面" className="w-full max-w-sm">
      <Skeleton className="h-36 rounded-xl" />
    </div>
  );
}
