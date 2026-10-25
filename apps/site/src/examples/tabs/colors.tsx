import { Tabs, TabsList, TabsTrigger } from "@lorelum/lumen-ui/components/tabs";
const colors = [
  { value: "default", label: "Default" },
  { value: "primary", label: "Primary" },
  { value: "success", label: "Success" },
  { value: "warning", label: "Warning" },
  { value: "danger", label: "Danger" },
  { value: "#8b5cf6", label: "Custom" },
];
export default function Colors() {
  return (
    <div className="flex flex-wrap justify-center gap-6">
      {colors.map(({ value, label }) => (
        <Tabs key={value} defaultValue="overview">
          <TabsList color={value} aria-label={label}>
            <TabsTrigger value="overview">{label}</TabsTrigger>
            <TabsTrigger value="details">详情</TabsTrigger>
          </TabsList>
        </Tabs>
      ))}
    </div>
  );
}
