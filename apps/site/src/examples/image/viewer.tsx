import { Image } from "@lorelum/lumen-ui/components/image";
import { Dialog } from "@lorelum/lumen-ui/components/dialog";
import { Button } from "@lorelum/lumen-ui/components/button";

export default function ImageViewer() {
  return (
    <Dialog>
      <div className="flex flex-col items-start gap-3">
        <Image src="/images/avatar-demo.svg" alt="头像插画缩略图" width={240} height={180} />
        <Dialog.Trigger render={<Button variant="glass" color="default" />}>
          查看完整图片
        </Dialog.Trigger>
      </div>
      <Dialog.Content>
        <Dialog.Header>
          <Dialog.Title>头像插画</Dialog.Title>
          <Dialog.Description>完整图片保留原始比例。</Dialog.Description>
        </Dialog.Header>
        <Dialog.Body>
          <Image
            src="/images/avatar-demo.svg"
            alt="玻璃质感头像插画"
            width={640}
            height={640}
            fit="contain"
          />
        </Dialog.Body>
      </Dialog.Content>
    </Dialog>
  );
}
