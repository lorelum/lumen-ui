import { useState } from "react";
import { FolderOpen } from "lucide-react";
import {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  EmptyDescription,
  EmptyContent,
} from "@lorelum/lumen-ui/components/empty";
import { Button } from "@lorelum/lumen-ui/components/button";
export default function EmptyExample() {
  const [created, setCreated] = useState(false);
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <FolderOpen />
        </EmptyMedia>
        <EmptyTitle>{created ? "第一个项目已创建" : "还没有项目"}</EmptyTitle>
        <EmptyDescription>
          {created
            ? "你可以继续添加内容，或重置这个演示。"
            : "新建第一个项目，开始整理团队的工作。"}
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button onClick={() => setCreated(!created)}>{created ? "重置演示" : "新建项目"}</Button>
      </EmptyContent>
    </Empty>
  );
}
