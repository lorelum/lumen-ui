import { Button } from "@lorelum/lumen-ui";
export default function Link() {
  return (
    <Button nativeButton={false} render={<a href="#参数" />}>
      Link
    </Button>
  );
}
