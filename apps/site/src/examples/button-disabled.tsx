import { Button } from "@lorelum/lumen-ui";
export default function Disabled() {
  return (
    <div className="flex flex-wrap gap-3">
      <Button disabled>Disabled</Button>
      <Button disabled variant="glass" color="default">
        Disabled
      </Button>
      <Button disabled variant="clear" color="default">
        Disabled
      </Button>
      <Button disabled variant="solid" color="danger">
        Disabled
      </Button>
    </div>
  );
}
