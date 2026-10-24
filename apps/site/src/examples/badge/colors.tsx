import { Badge } from "@lorelum/lumen-ui/components/badge";

export default function BadgeColors() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Badge color="default">Default</Badge>
      <Badge color="primary">Primary</Badge>
      <Badge color="success">Success</Badge>
      <Badge color="warning">Warning</Badge>
      <Badge color="danger">Danger</Badge>
      <Badge color="#7c3aed">Custom</Badge>
    </div>
  );
}
