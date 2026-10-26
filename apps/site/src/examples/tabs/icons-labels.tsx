import { Tabs } from "@lorelum/lumen-ui/components/tabs";
import { User, Shield, Bell } from "lucide-react";
export default function IconsLabels() {
  return (
    <Tabs defaultValue="account">
      <Tabs.List aria-label="账号设置">
        <Tabs.Trigger value="account">
          <User />
          Account
        </Tabs.Trigger>
        <Tabs.Trigger value="security">
          <Shield />
          Security
        </Tabs.Trigger>
        <Tabs.Trigger value="notifications">
          <Bell />
          Notifications
        </Tabs.Trigger>
      </Tabs.List>
    </Tabs>
  );
}
