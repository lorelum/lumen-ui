import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@lorelum/lumen-ui/components/card";

export default function CardBasic() {
  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Project Overview</CardTitle>
        <CardDescription>A compact summary of the current project.</CardDescription>
      </CardHeader>
      <CardContent>Three milestones are complete, with one remaining.</CardContent>
    </Card>
  );
}
