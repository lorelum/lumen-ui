import { Input } from "@lorelum/lumen-ui/components/input";

export default function Materials() {
  return (
    <div className="grid w-full gap-4 sm:grid-cols-3">
      <Input material="clear" aria-label="Clear" placeholder="Clear" />
      <Input material="balanced" aria-label="Balanced" placeholder="Balanced" />
      <Input material="smoked" aria-label="Smoked" placeholder="Smoked" />
    </div>
  );
}
