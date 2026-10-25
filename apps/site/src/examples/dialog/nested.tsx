import { Button } from "@lorelum/lumen-ui/components/button";
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@lorelum/lumen-ui/components/dialog";

export default function DialogNested() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="glass" color="default" />}>Open parent</DialogTrigger>
      <DialogContent size="lg">
        <DialogHeader>
          <DialogTitle>Parent dialog</DialogTitle>
          <DialogDescription>子对话框会显示在当前弹窗上方。</DialogDescription>
        </DialogHeader>
        <DialogBody>子对话框打开时，父对话框保持打开。</DialogBody>
        <DialogFooter>
          <Dialog>
            <DialogTrigger render={<Button />}>Open child</DialogTrigger>
            <DialogContent size="sm">
              <DialogHeader>
                <DialogTitle>Child dialog</DialogTitle>
              </DialogHeader>
              <DialogBody>关闭后会回到父对话框。</DialogBody>
              <DialogFooter>
                <DialogClose render={<Button variant="glass" color="default" />}>
                  Close child
                </DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
