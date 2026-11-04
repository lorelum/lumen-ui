import { Button } from "@lorelum/lumen-ui";
export default function Colors() {
  return (
    <div className="flex flex-wrap gap-3">
      <Button variant="solid" color="default">
        Default
      </Button>
      <Button variant="solid" color="primary">
        Primary
      </Button>
      <Button variant="solid" color="danger">
        Danger
      </Button>
    </div>
  );
}
