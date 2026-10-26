import { Inbox } from "lucide-react";
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@lorelum/lumen-ui";

export default function EmptyBasic() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <Inbox />
        </EmptyMedia>
        <EmptyTitle>没有找到匹配项</EmptyTitle>
        <EmptyDescription>调整筛选条件后再试一次。</EmptyDescription>
      </EmptyHeader>
    </Empty>
  );
}
