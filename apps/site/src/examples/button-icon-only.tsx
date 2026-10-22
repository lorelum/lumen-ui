import { MoreHorizontal, Settings, Trash2 } from "lucide-react";
import { Button } from "@lorelum/lumen-ui";
export default function IconOnly() {
  return (
    <div className="flex gap-3">
      <Button size="icon" variant="clear" color="default" aria-label="更多操作">
        <MoreHorizontal />
      </Button>
      <Button size="icon" variant="glass" color="default" aria-label="设置">
        <Settings />
      </Button>
      <Button size="icon" variant="solid" color="danger" aria-label="删除">
        <Trash2 />
      </Button>
    </div>
  );
}
