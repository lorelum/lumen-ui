import { Button } from "@lorelum/lumen-ui/components/button";
import { Dialog } from "@lorelum/lumen-ui/components/dialog";

export default function DialogNested() {
  return (
    <Dialog>
      <Dialog.Trigger render={<Button variant="glass" color="default" />}>
        Open parent
      </Dialog.Trigger>
      <Dialog.Content size="lg">
        <Dialog.Header>
          <Dialog.Title>Parent dialog</Dialog.Title>
          <Dialog.Description>子对话框会显示在当前弹窗上方。</Dialog.Description>
        </Dialog.Header>
        <Dialog.Body>子对话框打开时，父对话框保持打开。</Dialog.Body>
        <Dialog.Footer>
          <Dialog>
            <Dialog.Trigger render={<Button />}>Open child</Dialog.Trigger>
            <Dialog.Content size="sm">
              <Dialog.Header>
                <Dialog.Title>Child dialog</Dialog.Title>
              </Dialog.Header>
              <Dialog.Body>关闭后会回到父对话框。</Dialog.Body>
              <Dialog.Footer>
                <Dialog.Close render={<Button variant="glass" color="default" />}>
                  Close child
                </Dialog.Close>
              </Dialog.Footer>
            </Dialog.Content>
          </Dialog>
        </Dialog.Footer>
      </Dialog.Content>
    </Dialog>
  );
}
