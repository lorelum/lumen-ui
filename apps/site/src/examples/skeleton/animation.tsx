"use client";

import { useState } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Skeleton } from "@lorelum/lumen-ui/components/skeleton";

export default function SkeletonAnimation() {
  const [animate, setAnimate] = useState(true);

  return (
    <div className="flex w-full max-w-sm flex-col items-start gap-6">
      <div aria-busy="true" aria-label="正在加载摘要" className="w-full space-y-3">
        <Skeleton animate={animate} className="w-2/3" />
        <Skeleton animate={animate} />
        <Skeleton animate={animate} className="w-4/5" />
      </div>
      <Button aria-pressed={animate} onClick={() => setAnimate((value) => !value)}>
        {animate ? "关闭动画" : "开启动画"}
      </Button>
    </div>
  );
}
