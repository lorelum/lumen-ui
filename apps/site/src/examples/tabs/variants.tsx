import { Tabs, TabsList, TabsTrigger } from "@lorelum/lumen-ui/components/tabs";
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
          <TabsList variant={value} aria-label={label}>
            <TabsTrigger value="overview">{label}</TabsTrigger>
            <TabsTrigger value="details">Details</TabsTrigger>
          </TabsList>
        </Tabs>
      ))}
    </div>
  );
}
