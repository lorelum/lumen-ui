import { MoreHorizontal } from "lucide-react";
import { Button } from "@lorelum/lumen-ui";
export default function IconOnly() {
  return (
    <Button size="icon" aria-label="更多操作">
      <MoreHorizontal />
    </Button>
  );
}
