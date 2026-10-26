import { Card } from "@lorelum/lumen-ui/components/card";

export default function CardVariants() {
  return (
    <div className="grid w-full gap-4 sm:grid-cols-3">
      <Card>
        <Card.Header>
          <Card.Title>Default</Card.Title>
          <Card.Description>Panel surface with a medium shadow.</Card.Description>
        </Card.Header>
        <Card.Content>For distinct content sections.</Card.Content>
      </Card>
      <Card variant="soft">
        <Card.Header>
          <Card.Title>Soft</Card.Title>
          <Card.Description>Balanced surface with a small shadow.</Card.Description>
        </Card.Header>
        <Card.Content>For a quieter content layer.</Card.Content>
      </Card>
      <Card variant="plain">
        <Card.Header>
          <Card.Title>Plain</Card.Title>
          <Card.Description>No material surface or shadow.</Card.Description>
        </Card.Header>
        <Card.Content>For content without a card surface.</Card.Content>
      </Card>
    </div>
  );
}
