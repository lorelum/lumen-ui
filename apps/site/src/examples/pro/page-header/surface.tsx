import { Card } from "@lorelum/lumen-ui/components/card";
import { PageHeader } from "@lorelum/lumen-ui/pro/page-header";
export default function PageHeaderSurface() {
  return (
    <div className="w-full max-w-2xl space-y-4">
      <Card className="gap-0 py-0">
        <PageHeader variant="plain">
          <PageHeader.Content>
            <PageHeader.Title>项目文档</PageHeader.Title>
            <PageHeader.Description>标题使用外层 Card 的表面。</PageHeader.Description>
          </PageHeader.Content>
        </PageHeader>
        <Card.Content className="pb-4 text-sm text-muted-foreground">
          标题和正文共用一层材质。
        </Card.Content>
      </Card>
      <PageHeader material="balanced">
        <PageHeader.Content>
          <PageHeader.Title>独立页面标题</PageHeader.Title>
          <PageHeader.Description>显式选择 Balanced 材质。</PageHeader.Description>
        </PageHeader.Content>
      </PageHeader>
    </div>
  );
}
