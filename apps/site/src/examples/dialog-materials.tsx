import { Button } from "@lorelum/lumen-ui/components/button";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@lorelum/lumen-ui/components/dialog";

export default function Materials() {
  return (
    <Dialog>
      <DialogTrigger render={<Button />}>Smoked</DialogTrigger>
      <DialogContent material="smoked">
        <DialogHeader>
          <DialogTitle>Smoked</DialogTitle>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
}
