import { Badge } from "@lorelum/lumen-ui/components/badge";

export default function BadgeStatus() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Badge dot color="success">
        Online
      </Badge>
      <Badge dot color="warning">
        Awaiting Review
      </Badge>
      <Badge dot color="danger">
        Offline
      </Badge>
    </div>
  );
}
