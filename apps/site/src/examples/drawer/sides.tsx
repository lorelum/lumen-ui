import { Button } from "@lorelum/lumen-ui/components/button";
import { Drawer } from "@lorelum/lumen-ui/components/drawer";

export default function DrawerSides() {
  return (
    <div className="flex flex-wrap gap-3">
      {(["top", "right", "bottom", "left"] as const).map((side) => (
        <Drawer key={side} side={side}>
          <Drawer.Trigger render={<Button variant="glass" color="default" />}>
            {side[0].toUpperCase() + side.slice(1)}
          </Drawer.Trigger>
          <Drawer.Content>
            <Drawer.Header>
              <Drawer.Title>{side} 面板</Drawer.Title>
              <Drawer.Description>从对应视口边缘展开。</Drawer.Description>
            </Drawer.Header>
            <Drawer.Body>
              按 Escape 或点击关闭返回。左右面板默认宽 28rem，上下面板按内容决定高度。
            </Drawer.Body>
          </Drawer.Content>
        </Drawer>
      ))}
    </div>
  );
}
