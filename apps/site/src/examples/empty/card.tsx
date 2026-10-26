import { FolderOpen } from "lucide-react";
import { Card } from "@lorelum/lumen-ui/components/card";
import { Empty } from "@lorelum/lumen-ui/components/empty";

export default function EmptyCard() {
  return (
    <Card className="w-full max-w-sm">
      <Empty size="sm">
        <Empty.Header>
          <Empty.Media variant="icon">
            <FolderOpen />
          </Empty.Media>
          <Empty.Title>还没有收藏的项目</Empty.Title>
          <Empty.Description>收藏的项目会显示在这里。</Empty.Description>
        </Empty.Header>
      </Empty>
    </Card>
  );
}
