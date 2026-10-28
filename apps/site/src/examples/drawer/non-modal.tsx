import { useState } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Drawer } from "@lorelum/lumen-ui/components/drawer";

export default function DrawerNonModal() {
  const [count, setCount] = useState(0);
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Drawer modal={false} disablePointerDismissal side="left">
        <Drawer.Trigger render={<Button />}>辅助侧栏</Drawer.Trigger>
        <Drawer.Content>
          <Drawer.Header>
            <Drawer.Title>阅读提示</Drawer.Title>
            <Drawer.Description>非模态侧栏不会锁住页面滚动或焦点。</Drawer.Description>
          </Drawer.Header>
          <Drawer.Body>可以继续操作页面中的计数按钮，完成后主动关闭侧栏。</Drawer.Body>
        </Drawer.Content>
      </Drawer>
      <Button variant="glass" color="default" onClick={() => setCount(count + 1)}>
        页面操作 {count}
      </Button>
    </div>
  );
}
