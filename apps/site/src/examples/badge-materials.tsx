import { Badge } from "@lorelum/lumen-ui/components/badge";

export default function Materials() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <Badge material="clear">Clear</Badge>
      <Badge material="tinted">Tinted</Badge>
      <Badge material="danger">Danger</Badge>
    </div>
  );
}
