import { useState } from "react";
import { Bookmark, Check, Plus } from "lucide-react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { useSiteLocale } from "../../../i18n/locale";
import type { LumenParameters } from "../../model/parameters";

export function LumenActionExample({ parameters }: { parameters: LumenParameters }) {
  const isZh = useSiteLocale() === "zh";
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
        {created ? (isZh ? "项目已创建" : "Created") : isZh ? "新建项目" : "New Project"}
      </Button>
      <Button
        data-lumen-example="button"
        material={{ preset: "balanced", ...parameters }}
        style={{ borderRadius: parameters.radius }}
        size="icon"
        type="button"
        aria-label={isZh ? "收藏样板" : "Bookmark specimen"}
        aria-pressed={saved}
        onClick={() => setSaved((value) => !value)}
      >
        <Bookmark aria-hidden="true" fill={saved ? "currentColor" : "none"} />
      </Button>
    </div>
  );
}
