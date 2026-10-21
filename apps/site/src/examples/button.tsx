import { Button } from "@lorelum/lumen-ui";
export default function Variants() {
  return (
    <div className="flex flex-wrap gap-3">
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="clear">Clear</Button>
      <Button variant="danger">Danger</Button>
    </div>
  );
}
