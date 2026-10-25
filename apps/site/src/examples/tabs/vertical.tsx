import { Tabs, TabsList, TabsTrigger } from "@lorelum/lumen-ui/components/tabs";
import { User, Shield, Bell } from "lucide-react";
export default function Vertical() {
  return (
    <div className="flex flex-wrap justify-center gap-8">
      <Tabs defaultValue="account" orientation="vertical">
        <TabsList aria-label="纵向玻璃标签">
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
      <Tabs defaultValue="account" orientation="vertical">
        <TabsList aria-label="纵向线形标签" variant="line">
          <TabsTrigger value="account">Account</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
        </TabsList>
      </Tabs>
    </div>
  );
}
