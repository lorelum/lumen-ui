import { Card } from "@lorelum/lumen-ui/components/card";

export default function CardBasic() {
  return (
    <Card className="w-full max-w-md">
      <Card.Header>
        <Card.Title>Project Overview</Card.Title>
        <Card.Description>A compact summary of the current project.</Card.Description>
      </Card.Header>
      <Card.Content>Three milestones are complete, with one remaining.</Card.Content>
    </Card>
  );
}
