import { cn } from "cn";
import { Badge } from "@lorelum/lumen-ui/components/badge";
import { lumenPresets, type LumenPresetId } from "@lorelum/lumen-ui/themes";
import { useSiteLocale } from "../../i18n/locale";
import type { LumenModel } from "../view-models/use-lumen";

const presetSwatches: Record<LumenPresetId, string> = {
  clear: "bg-white/60 border border-black/15 dark:bg-white/15 dark:border-white/25",
  balanced: "bg-zinc-200 border border-black/10 dark:bg-zinc-600",
  tinted: "bg-primary",
  danger: "bg-destructive",
  panel: "bg-white border border-black/15 shadow-xs dark:bg-zinc-800 dark:border-white/20",
  smoked: "bg-zinc-800 border border-white/15",
};

const presetLabels: Record<LumenPresetId, { zh: string; en: string }> = {
  clear: { zh: "通透 Clear", en: "Clear" },
  balanced: { zh: "标准 Balanced", en: "Balanced" },
  tinted: { zh: "强调 Tinted", en: "Tinted" },
  danger: { zh: "危险 Danger", en: "Danger" },
  panel: { zh: "浮层 Panel", en: "Panel" },
  smoked: { zh: "烟色 Smoked", en: "Smoked" },
};

export function LumenPresetControl({ model }: { model: LumenModel }) {
  const locale = useSiteLocale();
  const isZh = locale === "zh";

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-foreground">
          {isZh ? "材质预设" : "Material Preset"}
        </span>
        {model.modified && (
          <Badge variant="flat" color="primary" size="sm" className="h-5 text-[10px]">
            {isZh ? "已微调" : "Modified"}
          </Badge>
        )}
      </div>
      <div className="grid grid-cols-2 gap-1.5">
        {lumenPresets.map((preset) => {
          const active = model.preset.id === preset.id;
          return (
            <button
              key={preset.id}
              type="button"
              data-lumen-action=""
              aria-pressed={active}
              onClick={() => model.selectPreset(preset.id)}
              className={cn(
                "flex h-9 items-center gap-2 rounded-xl border px-2.5 text-left text-xs font-medium transition-all",
                active
                  ? "border-primary/45 bg-primary/[0.08] text-foreground shadow-xs"
                  : "border-border/80 bg-card/60 text-muted-foreground hover:border-border hover:text-foreground",
              )}
            >
              <span
                aria-hidden="true"
                className={cn("size-3 shrink-0 rounded-full", presetSwatches[preset.id])}
              />
              <span className="truncate">{presetLabels[preset.id][locale]}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
