import { FolderOpen } from "lucide-react";
import { Card } from "@lorelum/lumen-ui/components/card";
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@lorelum/lumen-ui";

export default function EmptyCard() {
  return (
    <Card className="w-full max-w-sm">
      <Empty size="sm">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <FolderOpen />
          </EmptyMedia>
          <EmptyTitle>还没有收藏的项目</EmptyTitle>
          <EmptyDescription>收藏的项目会显示在这里。</EmptyDescription>
        </EmptyHeader>
      </Empty>
    </Card>
  );
}
