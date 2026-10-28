import { useRef, useState } from "react";
import { Star, StarOff } from "lucide-react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Card } from "@lorelum/lumen-ui/components/card";
import { Empty } from "@lorelum/lumen-ui/components/empty";

export default function EmptyCard() {
  const [saved, setSaved] = useState(false);
  const actionRef = useRef<HTMLButtonElement>(null);

  function toggleSaved() {
    setSaved((current) => !current);
    requestAnimationFrame(() => actionRef.current?.focus());
  }

  return (
    <Card material={{ preset: "panel", transmission: 0 }} className="w-full max-w-sm">
      {saved ? (
        <div className="flex flex-wrap items-center justify-between gap-3 p-5">
          <span className="text-sm font-medium">设计系统</span>
          <Button ref={actionRef} variant="clear" color="default" size="sm" onClick={toggleSaved}>
            <StarOff data-icon="inline-start" aria-hidden="true" />
            移除收藏
          </Button>
        </div>
      ) : (
        <Empty size="sm">
          <Empty.Header>
            <Empty.Media variant="icon">
              <Star aria-hidden="true" />
            </Empty.Media>
            <Empty.Title>还没有收藏的项目</Empty.Title>
            <Empty.Description>收藏常用项目，便于下次快速访问。</Empty.Description>
          </Empty.Header>
          <Empty.Content>
            <Button ref={actionRef} variant="clear" color="default" size="sm" onClick={toggleSaved}>
              收藏示例项目
            </Button>
          </Empty.Content>
        </Empty>
      )}
      <p className="sr-only" role="status" aria-atomic="true">
        {saved ? "已收藏设计系统" : "暂无收藏项目"}
      </p>
    </Card>
  );
}
