import { Tabs, TabsList, TabsTrigger } from "@lorelum/lumen-ui/components/tabs";
import { BookOpen, Rocket, Layers, Gamepad2, Search } from "lucide-react";
const items = [
  { value: "today", label: "Today", icon: BookOpen },
  { value: "games", label: "Games", icon: Rocket },
  { value: "apps", label: "Apps", icon: Layers },
  { value: "arcade", label: "Arcade", icon: Gamepad2 },
  { value: "search", label: "Search", icon: Search },
];
export default function Stacked() {
  return (
    <Tabs defaultValue="today" className="w-full max-w-xl">
      <TabsList sizing="equal" aria-label="浏览内容" className="h-20 w-full">
        {items.map(({ value, label, icon: Icon }) => (
          <TabsTrigger key={value} value={value} className="flex-col gap-1 px-2">
            <Icon className="size-5" />
            {label}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
}
