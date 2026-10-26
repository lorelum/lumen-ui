import { Tabs } from "@lorelum/lumen-ui/components/tabs";
const sections = ["Analytics", "Reports", "Performance", "Engagement", "Audience", "Settings"];
export default function Scroll() {
  return (
    <div className="flex w-full flex-wrap items-start justify-center gap-8">
      <Tabs defaultValue="Analytics" className="w-full max-w-sm">
        <Tabs.List aria-label="滚动标签" className="w-full">
          {sections.map((section) => (
            <Tabs.Trigger key={section} value={section}>
              {section}
            </Tabs.Trigger>
          ))}
        </Tabs.List>
      </Tabs>
      <Tabs defaultValue="Analytics" orientation="vertical">
        <Tabs.List aria-label="纵向滚动标签" className="h-44">
          {sections.map((section) => (
            <Tabs.Trigger key={section} value={section}>
              {section}
            </Tabs.Trigger>
          ))}
        </Tabs.List>
      </Tabs>
    </div>
  );
}
