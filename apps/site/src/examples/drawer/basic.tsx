import { Button } from "@lorelum/lumen-ui/components/button";
import { Drawer } from "@lorelum/lumen-ui/components/drawer";

export default function DrawerBasic() {
  return (
    <Drawer>
      <Drawer.Trigger render={<Button />}>查看详情</Drawer.Trigger>
      <Drawer.Content>
        <Drawer.Header>
          <Drawer.Title>项目详情</Drawer.Title>
          <Drawer.Description>查看当前项目的概要信息。</Drawer.Description>
        </Drawer.Header>
        <Drawer.Body>这是团队共享的知识库，包含工程规范与常用实践。</Drawer.Body>
        <Drawer.Footer>
          <Drawer.Close render={<Button variant="glass" color="default" />}>完成</Drawer.Close>
        </Drawer.Footer>
      </Drawer.Content>
    </Drawer>
  );
}
