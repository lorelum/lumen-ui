import { Badge } from "@lorelum/lumen-ui/components/badge";
import { statusLabels, type ProjectStatus } from "../../model/project";

export function ProjectStatusBadge({ status }: { status: ProjectStatus }) {
  const color =
    status === "completed"
      ? "success"
      : status === "review"
        ? "warning"
        : status === "active"
          ? "primary"
          : "default";
  return (
    <Badge variant="flat" dot color={color}>
      {statusLabels[status]}
    </Badge>
  );
}
