import { Button } from "@lorelum/lumen-ui/components/button";
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@lorelum/lumen-ui/components/dialog";

export default function DialogBasic() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="glass" color="default" />}>Open dialog</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Project details</DialogTitle>
          <DialogDescription>Review the details before continuing.</DialogDescription>
        </DialogHeader>
        <DialogBody>
          项目使用 LumenUI 组件库，状态为进行中。最近更新：统一对话框的滚动与关闭行为。
        </DialogBody>
      </DialogContent>
    </Dialog>
  );
}
