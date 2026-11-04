import { ChevronRight, Plus } from "lucide-react";
import { Button } from "@lorelum/lumen-ui";
export default function WithIcons() {
  return (
    <div className="flex flex-wrap gap-3">
      <Button>
        <Plus data-icon="inline-start" />
        Add
      </Button>
      <Button>
        Next
        <ChevronRight data-icon="inline-end" />
      </Button>
    </div>
  );
}
