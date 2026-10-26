import { Card } from "@lorelum/lumen-ui/components/card";

const materials = ["panel", "balanced", "smoked", "clear"] as const;

export default function CardMaterials() {
  return (
    <div className="grid w-full gap-4 sm:grid-cols-2">
      {materials.map((material) => (
        <Card key={material} material={material}>
          <Card.Header>
            <Card.Title>{material[0].toUpperCase() + material.slice(1)}</Card.Title>
            <Card.Description>Updated today</Card.Description>
          </Card.Header>
          <Card.Content>The material replaces the variant surface.</Card.Content>
        </Card>
      ))}
    </div>
  );
}
