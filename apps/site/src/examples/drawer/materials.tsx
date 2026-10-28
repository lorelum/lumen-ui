import { Button } from "@lorelum/lumen-ui/components/button";
import { Drawer } from "@lorelum/lumen-ui/components/drawer";

export default function DrawerMaterials() {
  return (
    <div className="flex gap-3">
      {(["panel", "solid"] as const).map((material) => (
        <Drawer key={material}>
          <Drawer.Trigger render={<Button variant="glass" color="default" />}>
            {material === "panel" ? "Panel" : "Solid"}
          </Drawer.Trigger>
          <Drawer.Content
            material={
              material === "panel" ? "panel" : { preset: "panel", transmission: 0, blur: 0 }
            }
          >
            <Drawer.Header>
              <Drawer.Title>阅读表面</Drawer.Title>
              <Drawer.Description>
                Panel 保留轻微透光；Solid 适合背景复杂的长篇详情。
              </Drawer.Description>
            </Drawer.Header>
            <Drawer.Body>
              材质只绘制在面板上，标题、正文和操作区共用这一层表面。两种材质均保留主题阴影与进入退出动画。
            </Drawer.Body>
          </Drawer.Content>
        </Drawer>
      ))}
    </div>
  );
}
