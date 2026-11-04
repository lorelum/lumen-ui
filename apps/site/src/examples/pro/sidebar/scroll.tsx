import { FileText, Settings } from "lucide-react";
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
          <Sidebar.Item
            icon={<Settings className="size-4" />}
            onClick={() => setSelected(0)}
            active={selected === 0}
          >
            设置
          </Sidebar.Item>
        </Sidebar.Footer>
      </Sidebar>
    </div>
  );
}
