import { Tabs } from "@lorelum/lumen-ui/components/tabs";
const variants = [
  { value: "default", label: "Default" },
  { value: "flat", label: "Flat" },
  { value: "line", label: "Line" },
] as const;
export default function Variants() {
  return (
    <div className="flex flex-wrap justify-center gap-8">
      {variants.map(({ value, label }) => (
        <Tabs key={value} defaultValue="overview">
          <Tabs.List variant={value} aria-label={label}>
            <Tabs.Trigger value="overview">{label}</Tabs.Trigger>
            <Tabs.Trigger value="details">Details</Tabs.Trigger>
          </Tabs.List>
        </Tabs>
      ))}
    </div>
  );
}
