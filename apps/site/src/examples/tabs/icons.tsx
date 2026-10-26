import { Tabs } from "@lorelum/lumen-ui/components/tabs";
import { CalendarDays, MessageSquare, Users, Folder } from "lucide-react";
export default function Icons() {
  return (
    <Tabs defaultValue="calendar">
      <Tabs.List aria-label="工作空间">
        <Tabs.Trigger className="px-4" value="calendar" aria-label="日历">
          <CalendarDays />
        </Tabs.Trigger>
        <Tabs.Trigger className="px-4" value="messages" aria-label="消息">
          <MessageSquare />
        </Tabs.Trigger>
        <Tabs.Trigger className="px-4" value="members" aria-label="成员">
          <Users />
        </Tabs.Trigger>
        <Tabs.Trigger className="px-4" value="files" aria-label="文件">
          <Folder />
        </Tabs.Trigger>
      </Tabs.List>
    </Tabs>
  );
}
