import { FileText } from "lucide-react";
import { useState } from "react";
import { Sidebar } from "@lorelum/lumen-ui/pro/sidebar";

export default function SidebarScroll() {
  const [selected, setSelected] = useState(1);
  return (
    <div className="h-80 overflow-hidden rounded-xl border border-border">
      <Sidebar aria-label="历史文档">
        <Sidebar.Header>
          <Sidebar.Trigger />
        </Sidebar.Header>
        <Sidebar.Content>
          <Sidebar.Group label="工作记录">
            {Array.from({ length: 20 }, (_, index) => index + 1).map((item) => (
              <Sidebar.Item
                key={item}
                icon={<FileText className="size-4" />}
                active={selected === item}
                disabled={item === 3}
                onClick={() => setSelected(item)}
              >
                记录 {item}
              </Sidebar.Item>
            ))}
          </Sidebar.Group>
        </Sidebar.Content>
        <Sidebar.Footer>
          <span className="text-center text-xs text-muted-foreground">20 份记录</span>
        </Sidebar.Footer>
      </Sidebar>
    </div>
  );
}
