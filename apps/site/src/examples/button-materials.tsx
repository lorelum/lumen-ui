import { Button } from "@lorelum/lumen-ui/components/button";

export default function Materials() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <Button material="clear">Clear</Button>
      <Button material="balanced">Balanced</Button>
      <Button material="smoked">Smoked</Button>
    </div>
  );
}
