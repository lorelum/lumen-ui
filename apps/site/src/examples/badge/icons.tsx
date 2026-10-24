import { Bell, CircleCheck } from "lucide-react";
import { Badge } from "@lorelum/lumen-ui/components/badge";

export default function BadgeIcons() {
  return (
    <div className="flex flex-wrap items-center gap-5">
      <Badge color="success">
        <CircleCheck data-icon="inline-start" aria-hidden="true" />
        Ready
      </Badge>
      <div className="flex items-center gap-2">
        <Bell aria-hidden="true" />
        <span>Notifications</span>
        <Badge variant="solid" color="danger">
          3
        </Badge>
      </div>
    </div>
  );
}
