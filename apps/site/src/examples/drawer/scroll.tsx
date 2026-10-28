import { Button } from "@lorelum/lumen-ui/components/button";
import { Drawer } from "@lorelum/lumen-ui/components/drawer";

export default function DrawerScroll() {
  return (
    <div className="flex gap-3">
      {(["inside", "outside"] as const).map((scrollBehavior) => (
        <Drawer key={scrollBehavior}>
          <Drawer.Trigger render={<Button variant="glass" color="default" />}>
            {scrollBehavior === "inside" ? "正文滚动" : "整面板滚动"}
          </Drawer.Trigger>
          <Drawer.Content scrollBehavior={scrollBehavior}>
            <Drawer.Header>
              <Drawer.Title>变更记录</Drawer.Title>
              <Drawer.Description>
                Inside 固定标题和操作区；Outside 滚动整块内容。
              </Drawer.Description>
            </Drawer.Header>
            <Drawer.Body>
              <ol className="space-y-5">
                {Array.from({ length: 30 }, (_, index) => (
                  <li key={index}>
                    第 {index + 1} 条：补充使用说明与示例，记录这次修改的行为和验证结果。
                  </li>
                ))}
              </ol>
            </Drawer.Body>
            <Drawer.Footer>
              <Drawer.Close render={<Button />}>完成</Drawer.Close>
            </Drawer.Footer>
          </Drawer.Content>
        </Drawer>
      ))}
    </div>
  );
}
