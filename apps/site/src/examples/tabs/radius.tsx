import { Tabs } from "@lorelum/lumen-ui/components/tabs";
const radii = [
  { value: "full", label: "Full" },
  { value: "sm", label: "Small" },
  { value: "md", label: "Medium" },
  { value: "lg", label: "Large" },
  { value: "none", label: "None" },
] as const;
export default function Radius() {
  return (
    <div className="flex flex-wrap justify-center gap-8">
      {radii.map(({ value, label }) => (
        <Tabs key={value} defaultValue="overview">
          <Tabs.List radius={value} aria-label={label}>
            <Tabs.Trigger value="overview">{label}</Tabs.Trigger>
            <Tabs.Trigger value="details">Details</Tabs.Trigger>
          </Tabs.List>
        </Tabs>
      ))}
    </div>
  );
}
