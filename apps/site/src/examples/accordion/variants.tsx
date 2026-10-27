import { Accordion } from "@lorelum/lumen-ui/components/accordion";

export default function AccordionVariants() {
  return (
    <div className="grid w-full gap-6 sm:grid-cols-2">
      {(["default", "plain"] as const).map((variant) => (
        <div key={variant} className="space-y-2">
          <p className="text-sm font-medium">{variant === "default" ? "Default" : "Plain"}</p>
          <Accordion variant={variant} defaultValue={["files"]}>
            <Accordion.Item value="files">
              <Accordion.Header>
                <Accordion.Trigger>项目文件</Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Panel>查看团队共享的设计稿与开发文档。</Accordion.Panel>
            </Accordion.Item>
            <Accordion.Item value="archive">
              <Accordion.Header>
                <Accordion.Trigger>归档内容</Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Panel>归档的文件仍可搜索和恢复。</Accordion.Panel>
            </Accordion.Item>
          </Accordion>
        </div>
      ))}
    </div>
  );
}
