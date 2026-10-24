import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@lorelum/lumen-ui/components/card";

const materials = ["panel", "balanced", "smoked", "clear"] as const;

export default function CardMaterials() {
  return (
    <div className="grid w-full gap-4 sm:grid-cols-2">
      {materials.map((material) => (
        <Card key={material} material={material}>
          <CardHeader>
            <CardTitle>{material[0].toUpperCase() + material.slice(1)}</CardTitle>
            <CardDescription>Updated today</CardDescription>
          </CardHeader>
          <CardContent>The material replaces the variant surface.</CardContent>
        </Card>
      ))}
    </div>
  );
}
