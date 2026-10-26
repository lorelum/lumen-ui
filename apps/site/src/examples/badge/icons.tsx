import { CircleCheck } from "lucide-react";
import { Badge } from "@lorelum/lumen-ui/components/badge";

export default function BadgeIcons() {
  return (
    <div className="flex flex-wrap items-center gap-5">
      <Badge color="success">
        <CircleCheck data-icon="inline-start" aria-hidden="true" />
        Ready
      </Badge>
    </div>
  );
}
