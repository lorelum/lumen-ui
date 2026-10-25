import { Tabs, TabsList, TabsTrigger } from "@lorelum/lumen-ui/components/tabs";
import { CalendarDays, MessageSquare, Users, Folder } from "lucide-react";
export default function Icons() {
  return (
    <Tabs defaultValue="calendar">
      <TabsList aria-label="工作空间">
        <TabsTrigger className="px-4" value="calendar" aria-label="日历">
          <CalendarDays />
        </TabsTrigger>
        <TabsTrigger className="px-4" value="messages" aria-label="消息">
          <MessageSquare />
        </TabsTrigger>
        <TabsTrigger className="px-4" value="members" aria-label="成员">
          <Users />
        </TabsTrigger>
        <TabsTrigger className="px-4" value="files" aria-label="文件">
          <Folder />
        </TabsTrigger>
      </TabsList>
    </Tabs>
  );
}
