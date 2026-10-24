import { Badge } from "@lorelum/lumen-ui/components/badge";

export default function BadgeVariants() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Badge variant="solid" color="primary">
        Solid
      </Badge>
      <Badge variant="glass" color="primary">
        Glass
      </Badge>
      <Badge variant="flat" color="primary">
        Flat
      </Badge>
      <Badge variant="clear" color="primary">
        Clear
      </Badge>
    </div>
  );
}
