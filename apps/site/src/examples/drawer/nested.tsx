import { Button } from "@lorelum/lumen-ui/components/button";
import { Drawer } from "@lorelum/lumen-ui/components/drawer";

export default function DrawerNested() {
  return (
    <Drawer>
      <Drawer.Trigger render={<Button />}>打开项目</Drawer.Trigger>
      <Drawer.Content>
        <Drawer.Header>
          <Drawer.Title>项目</Drawer.Title>
          <Drawer.Description>在详情中进一步查看成员信息。</Drawer.Description>
        </Drawer.Header>
        <Drawer.Body>
          <Drawer side="bottom">
            <Drawer.Trigger render={<Button variant="glass" color="default" />}>
              查看成员
            </Drawer.Trigger>
            <Drawer.Content>
              <Drawer.Header>
                <Drawer.Title>项目成员</Drawer.Title>
                <Drawer.Description>关闭此层后回到项目详情。</Drawer.Description>
              </Drawer.Header>
              <Drawer.Body>梦辰 · 项目负责人</Drawer.Body>
              <Drawer.Footer>
                <Drawer.Close render={<Button />}>返回项目</Drawer.Close>
              </Drawer.Footer>
            </Drawer.Content>
          </Drawer>
        </Drawer.Body>
      </Drawer.Content>
    </Drawer>
  );
}
