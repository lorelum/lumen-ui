import { ChevronRight, Plus, Trash2 } from "lucide-react";
import { Button } from "@lorelum/lumen-ui";
export default function WithIcons() {
  return (
    <div className="flex flex-wrap gap-3">
      <Button>
        <Plus data-icon="inline-start" />
        Add
      </Button>
      <Button variant="glass" color="default">
        Next
        <ChevronRight data-icon="inline-end" />
      </Button>
      <Button variant="solid" color="danger">
        <Trash2 data-icon="inline-start" />
        Delete
      </Button>
    </div>
  );
}
