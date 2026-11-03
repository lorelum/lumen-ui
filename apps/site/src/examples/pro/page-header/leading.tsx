import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { PageHeader } from "@lorelum/lumen-ui/pro/page-header";

export default function PageHeaderLeading() {
  const [detail, setDetail] = useState(true);
  return (
    <PageHeader className="w-full max-w-2xl">
      {detail && (
        <PageHeader.Leading>
          <Button
            variant="clear"
            color="default"
            size="icon-sm"
            aria-label="返回文档列表"
            onClick={() => setDetail(false)}
          >
            <ArrowLeft aria-hidden="true" />
          </Button>
        </PageHeader.Leading>
      )}
      <PageHeader.Content>
        <PageHeader.Title>{detail ? "产品说明" : "文档列表"}</PageHeader.Title>
        <PageHeader.Description>
          {detail ? "上线变更与验收记录" : "选择要阅读的文档"}
        </PageHeader.Description>
      </PageHeader.Content>
      {!detail && (
        <PageHeader.Actions>
          <Button size="sm" onClick={() => setDetail(true)}>
            打开产品说明
          </Button>
        </PageHeader.Actions>
      )}
    </PageHeader>
  );
}
