import { useState } from "react";
import { Check, Plus, Bookmark } from "lucide-react";
import type { LumenParameters } from "../../model/parameters";
import { Button } from "@lorelum/lumen-ui/components/button";

export function LumenActionExample({ parameters }: { parameters: LumenParameters }) {
  const [created, setCreated] = useState(false);
  const [saved, setSaved] = useState(false);
  return (
    <div className="flex items-center justify-center gap-2.5">
      <Button
        data-lumen-example="button"
        material={{ preset: "balanced", ...parameters }}
        style={{ borderRadius: parameters.radius }}
        type="button"
        onClick={() => setCreated((value) => !value)}
        aria-pressed={created}
      >
        {created ? (
          <Check data-icon="inline-start" aria-hidden="true" />
        ) : (
          <Plus data-icon="inline-start" aria-hidden="true" />
        )}
        {created ? "项目已创建" : "新建项目"}
      </Button>
      <Button
        data-lumen-example="button"
        material={{ preset: "balanced", ...parameters }}
        style={{ borderRadius: parameters.radius }}
        size="icon"
        type="button"
        aria-label="收藏样板"
        aria-pressed={saved}
        onClick={() => setSaved((value) => !value)}
      >
        <Bookmark aria-hidden="true" fill={saved ? "currentColor" : "none"} />
      </Button>
    </div>
  );
}
