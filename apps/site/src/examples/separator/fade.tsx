import { Separator } from "@lorelum/lumen-ui/components/separator";

export default function SeparatorFade() {
  return (
    <div className="grid w-full max-w-sm gap-5">
      <div className="grid gap-3">
        <p className="text-sm font-medium">Line</p>
        <Separator />
      </div>
      <div className="grid gap-3">
        <p className="text-sm font-medium">Fade</p>
        <Separator variant="fade" />
      </div>
    </div>
  );
}
