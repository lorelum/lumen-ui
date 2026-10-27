"use client";

import { useState } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Skeleton } from "@lorelum/lumen-ui/components/skeleton";

export default function SkeletonLoading() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="flex w-full max-w-sm flex-col items-start gap-6">
      <section aria-busy={loading} aria-label="项目摘要" className="min-h-24 w-full">
        {loading ? (
          <div className="space-y-3">
            <Skeleton className="h-5 w-1/2" />
            <Skeleton />
            <Skeleton className="w-3/4" />
          </div>
        ) : (
          <div className="space-y-2">
            <h3 className="font-medium">组件文档整理</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              已补齐安装说明和使用示例，可以开始检查页面中的真实交互。
            </p>
          </div>
        )}
      </section>
      <Button onClick={() => setLoading((value) => !value)}>
        {loading ? "显示内容" : "显示加载状态"}
      </Button>
    </div>
  );
}
