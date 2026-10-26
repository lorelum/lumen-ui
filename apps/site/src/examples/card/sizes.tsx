import { Card } from "@lorelum/lumen-ui/components/card";

export default function CardSizes() {
  return (
    <div className="grid w-full gap-4 sm:grid-cols-2">
      <Card>
        <Card.Header>
          <Card.Title>Default</Card.Title>
        </Card.Header>
        <Card.Content>Standard internal spacing.</Card.Content>
      </Card>
      <Card size="sm">
        <Card.Header>
          <Card.Title>Small</Card.Title>
        </Card.Header>
        <Card.Content>Reduced internal spacing.</Card.Content>
      </Card>
    </div>
  );
}
