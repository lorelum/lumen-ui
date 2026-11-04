import { useState } from "react";
import { Ellipsis } from "lucide-react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Dropdown } from "@lorelum/lumen-ui/components/dropdown";
import { PageHeader } from "@lorelum/lumen-ui/pro/page-header";

export default function PageHeaderActions() {
  const [complete, setComplete] = useState(false);
  return (
    <PageHeader className="w-full max-w-2xl">
      <PageHeader.Content>
        <PageHeader.Title>产品验收</PageHeader.Title>
        <PageHeader.Description>{complete ? "已完成" : "处理中"}</PageHeader.Description>
      </PageHeader.Content>
      <PageHeader.Actions>
        <Dropdown>
          <Dropdown.Trigger
            render={<Button variant="glass" color="default" size="icon-sm" aria-label="更多操作" />}
          >
            <Ellipsis aria-hidden="true" />
          </Dropdown.Trigger>
          <Dropdown.Content align="end">
            <Dropdown.Item onClick={() => setComplete(!complete)}>
              {complete ? "恢复处理中" : "标记完成"}
            </Dropdown.Item>
          </Dropdown.Content>
        </Dropdown>
      </PageHeader.Actions>
    </PageHeader>
  );
}
