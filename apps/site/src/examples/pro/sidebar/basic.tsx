import { FileText, MessageSquare } from "lucide-react";
import { useState } from "react";
import { Sidebar } from "@lorelum/lumen-ui/pro/sidebar";

export default function SidebarBasic() {
  const [selected, setSelected] = useState("notes");
  return (
    <div className="h-80 overflow-hidden rounded-xl border border-border">
      <Sidebar aria-label="文档导航">
        <Sidebar.Header>
          <Sidebar.Trigger />
        </Sidebar.Header>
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
              nativeButton={false}
              render={<a href="#discussion" />}
              onClick={(event) => {
                event.preventDefault();
                setSelected("discussion");
              }}
            >
              团队讨论
            </Sidebar.Item>
          </Sidebar.Group>
        </Sidebar.Content>
      </Sidebar>
    </div>
  );
}
