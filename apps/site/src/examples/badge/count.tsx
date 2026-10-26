import { Bell } from "lucide-react";
import { Badge } from "@lorelum/lumen-ui/components/badge";

export default function BadgeCount() {
  return (
    <div className="flex items-center gap-2">
      <Bell aria-hidden="true" />
      <span>Notifications</span>
      <Badge variant="solid" color="danger">
        3
      </Badge>
    </div>
  );
}
