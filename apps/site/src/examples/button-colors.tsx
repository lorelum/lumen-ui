import { Button } from "@lorelum/lumen-ui";

export default function Colors() {
  return (
    <div className="flex flex-col gap-3">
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
      <div className="flex flex-wrap gap-3">
        <Button variant="glass" color="default">
          Default
        </Button>
        <Button variant="glass" color="primary">
          Primary
        </Button>
        <Button variant="glass" color="danger">
          Danger
        </Button>
      </div>
      <div className="flex flex-wrap gap-3">
        <Button variant="flat" color="default">
          Default
        </Button>
        <Button variant="flat" color="primary">
          Primary
        </Button>
        <Button variant="flat" color="danger">
          Danger
        </Button>
      </div>
      <div className="flex flex-wrap gap-3">
        <Button variant="clear" color="default">
          Default
        </Button>
        <Button variant="clear" color="primary">
          Primary
        </Button>
        <Button variant="clear" color="danger">
          Danger
        </Button>
      </div>
    </div>
  );
}
