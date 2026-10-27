import { Accordion } from "@lorelum/lumen-ui/components/accordion";

export default function AccordionBasic() {
  return (
    <Accordion defaultValue={["invite"]} className="max-w-md">
      <Accordion.Item value="invite">
        <Accordion.Header>
          <Accordion.Trigger>如何邀请协作者？</Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Panel>在项目设置中复制邀请链接，发送给需要加入的成员。</Accordion.Panel>
      </Accordion.Item>
      <Accordion.Item value="access">
        <Accordion.Header>
          <Accordion.Trigger>可以调整成员权限吗？</Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Panel>管理员可以在成员列表中调整权限，变更后立即生效。</Accordion.Panel>
      </Accordion.Item>
    </Accordion>
  );
}
