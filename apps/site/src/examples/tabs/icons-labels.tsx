import { Tabs, TabsList, TabsTrigger } from "@lorelum/lumen-ui/components/tabs";
import { User, Shield, Bell } from "lucide-react";
export default function IconsLabels() {
  return (
    <Tabs defaultValue="account">
      <TabsList aria-label="账号设置">
        <TabsTrigger value="account">
          <User />
          Account
        </TabsTrigger>
        <TabsTrigger value="security">
          <Shield />
          Security
        </TabsTrigger>
        <TabsTrigger value="notifications">
          <Bell />
          Notifications
        </TabsTrigger>
      </TabsList>
    </Tabs>
  );
}
