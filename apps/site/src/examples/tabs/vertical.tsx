import { Tabs } from "@lorelum/lumen-ui/components/tabs";
import { User, Shield, Bell } from "lucide-react";
export default function Vertical() {
  return (
    <div className="flex flex-wrap justify-center gap-8">
      <Tabs defaultValue="account" orientation="vertical">
        <Tabs.List aria-label="纵向玻璃标签">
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
      <Tabs defaultValue="account" orientation="vertical">
        <Tabs.List aria-label="纵向线形标签" variant="line">
          <Tabs.Trigger value="account">Account</Tabs.Trigger>
          <Tabs.Trigger value="security">Security</Tabs.Trigger>
          <Tabs.Trigger value="notifications">Notifications</Tabs.Trigger>
        </Tabs.List>
      </Tabs>
    </div>
  );
}
