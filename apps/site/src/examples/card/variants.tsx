import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@lorelum/lumen-ui/components/card";

export default function CardVariants() {
  return (
    <div className="grid w-full gap-4 sm:grid-cols-3">
      <Card>
        <CardHeader>
          <CardTitle>Default</CardTitle>
          <CardDescription>Panel surface with a medium shadow.</CardDescription>
        </CardHeader>
        <CardContent>For distinct content sections.</CardContent>
      </Card>
      <Card variant="soft">
        <CardHeader>
          <CardTitle>Soft</CardTitle>
          <CardDescription>Balanced surface with a small shadow.</CardDescription>
        </CardHeader>
        <CardContent>For a quieter content layer.</CardContent>
      </Card>
      <Card variant="plain">
        <CardHeader>
          <CardTitle>Plain</CardTitle>
          <CardDescription>No material surface or shadow.</CardDescription>
        </CardHeader>
        <CardContent>For content without a card surface.</CardContent>
      </Card>
    </div>
  );
}
