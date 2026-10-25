import { Tabs, TabsList, TabsTrigger } from "@lorelum/lumen-ui/components/tabs";
const sections = ["Analytics", "Reports", "Performance", "Engagement", "Audience", "Settings"];
export default function Scroll() {
  return (
    <div className="flex w-full flex-wrap items-start justify-center gap-8">
      <Tabs defaultValue="Analytics" className="w-full max-w-sm">
        <TabsList aria-label="滚动标签" className="w-full">
          {sections.map((section) => (
            <TabsTrigger key={section} value={section}>
              {section}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
      <Tabs defaultValue="Analytics" orientation="vertical">
        <TabsList aria-label="纵向滚动标签" className="h-44">
          {sections.map((section) => (
            <TabsTrigger key={section} value={section}>
              {section}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
    </div>
  );
}
