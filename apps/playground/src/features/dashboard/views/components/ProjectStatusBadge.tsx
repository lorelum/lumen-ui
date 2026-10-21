import { Badge } from "@lorelum/lumen-ui/components/badge";
import { statusLabels, type ProjectStatus } from "../../model/project";

export function ProjectStatusBadge({ status }: { status: ProjectStatus }) {
  const variant =
    status === "completed"
      ? "success"
      : status === "review"
        ? "warning"
        : status === "active"
          ? "default"
          : "secondary";
  return <Badge variant={variant}>{statusLabels[status]}</Badge>;
}
