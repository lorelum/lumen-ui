import { Plus } from "lucide-react";
import { Button } from "@lorelum/lum-ui/components/button";
export default function ButtonSizesExample() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button size="xs">极小</Button>
      <Button size="sm">小</Button>
      <Button>默认</Button>
      <Button size="lg">大</Button>
      <Button size="icon" variant="outline" aria-label="添加项目">
        <Plus />
      </Button>
    </div>
  );
}
