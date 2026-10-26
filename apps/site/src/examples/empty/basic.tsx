import { Inbox } from "lucide-react";
import { Empty } from "@lorelum/lumen-ui/components/empty";

export default function EmptyBasic() {
  return (
    <Empty>
      <Empty.Header>
        <Empty.Media variant="icon">
          <Inbox />
        </Empty.Media>
        <Empty.Title>没有找到匹配项</Empty.Title>
        <Empty.Description>调整筛选条件后再试一次。</Empty.Description>
      </Empty.Header>
    </Empty>
  );
}
