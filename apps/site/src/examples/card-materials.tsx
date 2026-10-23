import { Card, CardHeader, CardTitle } from "@lorelum/lumen-ui/components/card";

export default function Materials() {
  return (
    <div className="grid w-full gap-4 sm:grid-cols-2">
      <Card material="panel">
        <CardHeader>
          <CardTitle>Panel</CardTitle>
        </CardHeader>
      </Card>
      <Card material="smoked">
        <CardHeader>
          <CardTitle>Smoked</CardTitle>
        </CardHeader>
      </Card>
    </div>
  );
}
