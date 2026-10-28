import { Breadcrumb } from "@lorelum/lumen-ui/components/breadcrumb";

export default function BreadcrumbLongLabel() {
  return (
    <div className="w-full max-w-sm">
      <Breadcrumb aria-label="文档路径">
        <Breadcrumb.List>
          <Breadcrumb.Item>Design</Breadcrumb.Item>
          <Breadcrumb.Separator />
          <Breadcrumb.Item>
            <Breadcrumb.Page>
              <span className="break-words">跨团队组件设计规范与无障碍交互实施指南</span>
            </Breadcrumb.Page>
          </Breadcrumb.Item>
        </Breadcrumb.List>
      </Breadcrumb>
    </div>
  );
}
