import { useRef, useState } from "react";
import { Input } from "@lorelum/lumen-ui/components/input";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Drawer } from "@lorelum/lumen-ui/components/drawer";

export default function DrawerControlled() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("工程知识库");
  const [saved, setSaved] = useState(name);
  const input = useRef<HTMLInputElement>(null);
  return (
    <div className="flex flex-col items-center gap-3">
      <Drawer open={open} onOpenChange={setOpen} disablePointerDismissal>
        <Drawer.Trigger render={<Button />}>编辑名称</Drawer.Trigger>
        <Drawer.Content showCloseButton={false} initialFocus={input}>
          <Drawer.Header>
            <Drawer.Title>编辑名称</Drawer.Title>
            <Drawer.Description>
              外部点击不会关闭。保存会更新下方名称，Escape 仍可取消。
            </Drawer.Description>
          </Drawer.Header>
          <Drawer.Body>
            <form
              id="drawer-name"
              onSubmit={(event) => {
                event.preventDefault();
                setSaved(name);
                setOpen(false);
              }}
            >
              <Input
                ref={input}
                aria-label="项目名称"
                value={name}
                onValueChange={setName}
                required
              />
            </form>
          </Drawer.Body>
          <Drawer.Footer>
            <Drawer.Close render={<Button variant="glass" color="default" />}>取消</Drawer.Close>
            <Button form="drawer-name" type="submit">
              保存
            </Button>
          </Drawer.Footer>
        </Drawer.Content>
      </Drawer>
      <p role="status">已保存：{saved}</p>
    </div>
  );
}
