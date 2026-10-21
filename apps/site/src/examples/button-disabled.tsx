import { Button } from "@lorelum/lumen-ui";
export default function Disabled() {
  return (
    <div className="flex flex-wrap gap-3">
      <Button disabled>Disabled</Button>
      <Button disabled variant="secondary">
        Disabled
      </Button>
      <Button disabled variant="clear">
        Disabled
      </Button>
      <Button disabled variant="danger">
        Disabled
      </Button>
    </div>
  );
}
