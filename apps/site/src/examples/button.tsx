import { Button } from "@lorelum/lumen-ui";
export default function Variants() {
  return (
    <div className="flex flex-wrap gap-3">
      <Button variant="solid" color="primary">
        Solid
      </Button>
      <Button variant="glass" color="primary">
        Glass
      </Button>
      <Button variant="flat" color="primary">
        Flat
      </Button>
      <Button variant="clear" color="primary">
        Clear
      </Button>
    </div>
  );
}
