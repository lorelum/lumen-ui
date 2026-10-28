import { Inbox } from "lucide-react";
import { Empty } from "@lorelum/lumen-ui/components/empty";

export default function EmptyBasic() {
  return (
    <Empty material={{ preset: "panel", transmission: 0 }}>
      <Empty.Header>
        <Empty.Media variant="icon">
          <Inbox aria-hidden="true" />
        </Empty.Media>
        <Empty.Title>暂无内容</Empty.Title>
        <Empty.Description>添加内容后会显示在这里。</Empty.Description>
      </Empty.Header>
    </Empty>
  );
}
