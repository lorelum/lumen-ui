import { Button } from "@lorelum/lumen-ui/components/button";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@lorelum/lumen-ui/components/dialog";
import { lumenPresets } from "@lorelum/lumen-ui/themes";

export default function Materials() {
  return (
    <div className="flex flex-wrap gap-4">
      {lumenPresets.map((preset) => (
        <Dialog key={preset.id}>
          <DialogTrigger render={<Button material={preset.id} />}>
            {preset.id.charAt(0).toUpperCase() + preset.id.slice(1)}
          </DialogTrigger>
          <DialogContent material={preset.id}>
            <DialogHeader>
              <DialogTitle>{preset.id.charAt(0).toUpperCase() + preset.id.slice(1)}</DialogTitle>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      ))}
    </div>
  );
}
