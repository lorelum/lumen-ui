import { FileText, MessageSquare } from "lucide-react";
import { useState } from "react";
import { Card } from "@lorelum/lumen-ui/components/card";
import { Sidebar } from "@lorelum/lumen-ui/pro/sidebar";
export default function SidebarSurface() {
  const [selected, setSelected] = useState("notes");
  const items = (
    <Sidebar.Content>
      <Sidebar.Group label="文档">
        <Sidebar.Item
          icon={<FileText className="size-4" />}
          active={selected === "notes"}
          onClick={() => setSelected("notes")}
        >
          工作笔记
        </Sidebar.Item>
        <Sidebar.Item
          icon={<MessageSquare className="size-4" />}
          active={selected === "discussion"}
          onClick={() => setSelected("discussion")}
        >
          团队讨论
        </Sidebar.Item>
      </Sidebar.Group>
    </Sidebar.Content>
  );
  return (
    <div className="flex flex-wrap gap-4">
      <Card className="h-64 gap-0 p-0">
        <Sidebar variant="plain" aria-label="内嵌导航">
          {items}
        </Sidebar>
      </Card>
      <div className="h-64">
        <Sidebar material="balanced" aria-label="自定义材质导航">
          {items}
        </Sidebar>
      </div>
    </div>
  );
}
