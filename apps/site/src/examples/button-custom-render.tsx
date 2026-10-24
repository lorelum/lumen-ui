import { useState } from "react";
import { Button } from "@lorelum/lumen-ui";

export default function ButtonCustomRender() {
  const [active, setActive] = useState(false);

  return (
    <div className="flex flex-col items-start gap-3">
      <Button
        render={<button type="button" aria-pressed={active} />}
        onClick={() => setActive((current) => !current)}
      >
        {active ? "Active" : "Toggle"}
      </Button>
      <p className="m-0 text-sm text-muted-foreground" role="status">
        State: {active ? "Active" : "Inactive"}
      </p>
    </div>
  );
}
