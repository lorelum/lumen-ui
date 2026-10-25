import { Tabs, TabsList, TabsTrigger } from "@lorelum/lumen-ui/components/tabs";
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
          <TabsList radius={value} aria-label={label}>
            <TabsTrigger value="overview">{label}</TabsTrigger>
            <TabsTrigger value="details">Details</TabsTrigger>
          </TabsList>
        </Tabs>
      ))}
    </div>
  );
}
