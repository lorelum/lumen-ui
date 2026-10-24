import { Card, CardContent, CardHeader, CardTitle } from "@lorelum/lumen-ui/components/card";

export default function CardSizes() {
  return (
    <div className="grid w-full gap-4 sm:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Default</CardTitle>
        </CardHeader>
        <CardContent>Standard internal spacing.</CardContent>
      </Card>
      <Card size="sm">
        <CardHeader>
          <CardTitle>Small</CardTitle>
        </CardHeader>
        <CardContent>Reduced internal spacing.</CardContent>
      </Card>
    </div>
  );
}
