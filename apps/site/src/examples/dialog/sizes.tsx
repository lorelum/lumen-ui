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

const sizes = [
  { size: "sm", label: "Small" },
  { size: "default", label: "Default" },
  { size: "lg", label: "Large" },
] as const;

export default function DialogSizes() {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      {sizes.map(({ size, label }) => (
        <Dialog key={size}>
          <DialogTrigger render={<Button variant="glass" color="default" />}>{label}</DialogTrigger>
          <DialogContent size={size}>
            <DialogHeader>
              <DialogTitle>{label} dialog</DialogTitle>
              <DialogDescription>尺寸只改变弹窗最大宽度，内容布局保持一致。</DialogDescription>
            </DialogHeader>
            <DialogBody>各尺寸使用相同的标题、正文与操作布局。</DialogBody>
            <DialogFooter>
              <DialogClose render={<Button variant="glass" color="default" />}>Close</DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      ))}
    </div>
  );
}
