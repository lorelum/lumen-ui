import { Accordion } from "@lorelum/lumen-ui/components/accordion";

export default function AccordionMaterials() {
  return (
    <div className="grid w-full gap-6 sm:grid-cols-2">
      {(["panel", "balanced"] as const).map((material) => (
        <div key={material} className="space-y-2">
          <p className="text-sm font-medium">{material === "panel" ? "Panel" : "Balanced"}</p>
          <Accordion material={material} defaultValue={["storage"]}>
            <Accordion.Item value="storage">
              <Accordion.Header>
                <Accordion.Trigger>文件存储在哪里？</Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Panel>文件保存在团队空间中，成员根据项目权限访问。</Accordion.Panel>
            </Accordion.Item>
            <Accordion.Item value="export">
              <Accordion.Header>
                <Accordion.Trigger>如何导出文件？</Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Panel>在文件菜单中选择导出，下载原始文件。</Accordion.Panel>
            </Accordion.Item>
          </Accordion>
        </div>
      ))}
    </div>
  );
}
