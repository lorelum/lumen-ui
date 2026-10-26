import { Button } from "@lorelum/lumen-ui/components/button";
import { Dialog } from "@lorelum/lumen-ui/components/dialog";

export default function DialogBasic() {
  return (
    <Dialog>
      <Dialog.Trigger render={<Button variant="glass" color="default" />}>
        Open dialog
      </Dialog.Trigger>
      <Dialog.Content>
        <Dialog.Header>
          <Dialog.Title>Project details</Dialog.Title>
          <Dialog.Description>Review the details before continuing.</Dialog.Description>
        </Dialog.Header>
        <Dialog.Body>
          项目使用 LumenUI 组件库，状态为进行中。最近更新：统一对话框的滚动与关闭行为。
        </Dialog.Body>
      </Dialog.Content>
    </Dialog>
  );
}
