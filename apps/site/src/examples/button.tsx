import { Button } from "@lorelum/lumen-ui";
export default function Variants() {
  return (
    <div className="flex flex-wrap gap-3">
      <Button variant="solid" color="default">
        Solid
      </Button>
      <Button variant="glass" color="default">
        Glass
      </Button>
      <Button variant="flat" color="default">
        Flat
      </Button>
      <Button variant="clear" color="default">
        Clear
      </Button>
    </div>
  );
}
