import { Check, Code2, Copy, RotateCcw } from "lucide-react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { ColorPicker } from "@lorelum/lumen-ui/components/color-picker";
import { Popup } from "@lorelum/lumen-ui/components/popup";
import { Slider } from "@lorelum/lumen-ui/components/slider";
import { useToastManager } from "@lorelum/lumen-ui/components/toast";
import { appearancePrimaryColor } from "@lorelum/lumen-ui/themes";
import { useAppearance } from "../../appearance/appearance-context";
import { useSiteLocale } from "../../i18n/locale";
import { materialTargets } from "../model/examples";
import { parameterControls } from "../model/parameters";
import type { LumenModel } from "../view-models/use-lumen";
import { LumenAnimationControls } from "./LumenAnimationControls";
import { LumenPresetControl } from "./LumenPresetControl";

const quickTintSwatches = [
  "#ffffff",
  "#2296f8",
  "#18181b",
  "#6366f1",
  "#10b981",
  "#f59e0b",
  "#ff3b30",
] as const;

function resolvePickerHex(
  value: string,
  scheme: "blue" | "obsidian",
  mode: "light" | "dark",
): string {
  const trimmed = value.trim();
  if (/^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(trimmed)) return trimmed;
  if (trimmed === "var(--primary)") return appearancePrimaryColor(scheme, mode);
  if (trimmed === "var(--destructive)") return mode === "dark" ? "#ff453a" : "#ff3b30";
  if (trimmed === "var(--material-smoked-tint)") return "#282828";
  if (trimmed === "var(--material-balanced-tint)") return mode === "dark" ? "#737373" : "#f4f4f4";
  if (trimmed === "var(--material-clear-tint)" || trimmed === "var(--material-panel-tint)") {
    return mode === "dark" ? "#282828" : "#fafafa";
  }
  return appearancePrimaryColor(scheme, mode);
}

export function LumenControls({ model }: { model: LumenModel }) {
  const locale = useSiteLocale();
  const isZh = locale === "zh";
  const { settings } = useAppearance();
  const toast = useToastManager();
  const activeTarget = materialTargets.find((item) => item.id === model.selectedTarget)!;

  async function handleCopy(format: "css" | "react") {
    const ok = await model.copy(format);
    if (ok) {
      toast.add({
        title:
          format === "react"
            ? isZh
              ? "已复制 useMaterial 代码"
              : "Copied useMaterial snippet"
            : isZh
              ? "已复制 CSS 变量"
              : "Copied CSS variables",
        description: `${activeTarget.name[locale]} · ${model.preset.id}`,
        type: "success",
      });
    } else {
      toast.add({
        title: isZh ? "剪贴板访问失败" : "Clipboard access denied",
        type: "error",
      });
    }
  }

  return (
    <aside
      className="flex min-h-0 flex-col border-l border-border/80 bg-background max-[860px]:border-t max-[860px]:border-l-0"
      aria-label={isZh ? "材质参数调校" : "Material inspector"}
    >
      {/* Scrollable Inspector Body */}
      <div className="min-h-0 flex-1 space-y-6 overflow-y-auto px-5 py-5">
        <div className="flex items-baseline justify-between gap-3">
          <div>
            <h1 className="text-base font-semibold tracking-tight text-foreground">
              {isZh ? "材质调参台" : "Material Studio"}
            </h1>
            <p className="mt-0.5 text-xs text-muted-foreground">
              {activeTarget.name[locale]} · <span className="font-mono">{model.preset.id}</span>
            </p>
          </div>
          <Button
            size="sm"
            variant="clear"
            color="default"
            onClick={model.reset}
            disabled={!model.modified}
          >
            <RotateCcw data-icon="inline-start" className="size-3.5" />
            {isZh ? "重置" : "Reset"}
          </Button>
        </div>

        <LumenPresetControl model={model} />

        {/* Glass Tint Color Picker */}
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="font-medium text-foreground">
              {isZh ? "玻璃染色" : "Surface Tint"}
            </span>
            <span className="max-w-44 truncate font-mono text-[11px] text-muted-foreground">
              {model.parameters.tint}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Popup>
              <Popup.Trigger
                render={
                  <button
                    type="button"
                    data-lumen-action=""
                    className="flex h-9 flex-1 items-center gap-2.5 rounded-xl border border-border/80 bg-card/70 px-3 text-xs font-medium text-foreground transition-colors hover:border-border"
                  />
                }
              >
                <span
                  aria-hidden="true"
                  className="size-4 shrink-0 rounded-full border border-black/15 shadow-xs dark:border-white/20"
                  style={{ backgroundColor: model.parameters.tint }}
                />
                <span className="truncate font-mono text-[11px] text-muted-foreground">
                  {model.parameters.tint}
                </span>
              </Popup.Trigger>
              <Popup.Content align="end" className="w-72">
                <ColorPicker
                  variant="plain"
                  value={resolvePickerHex(model.parameters.tint, settings.color, settings.mode)}
                  onValueChange={(value) => model.update("tint", value)}
                  aria-label={isZh ? "选择玻璃染色" : "Pick glass tint"}
                >
                  <ColorPicker.Area className="h-28" />
                  <div className="flex items-center gap-3">
                    <ColorPicker.Swatch className="size-8 shrink-0 rounded-lg" />
                    <ColorPicker.Sliders className="min-w-0 flex-1" />
                  </div>
                  <ColorPicker.Fields />
                  <ColorPicker.Presets colors={quickTintSwatches} />
                </ColorPicker>
              </Popup.Content>
            </Popup>
          </div>
        </div>

        {/* Physical Optical Sliders */}
        <div className="space-y-4 border-t border-border/70 pt-5">
          {parameterControls.map((control) => (
            <div key={control.key} className="space-y-1">
              <div className="flex items-center justify-between gap-4 text-xs">
                <span className="font-medium text-foreground">{control.label[locale]}</span>
                <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
                  {model.parameters[control.key]}
                  <span className="ml-0.5">{control.unit}</span>
                </span>
              </div>
              <Slider
                value={model.parameters[control.key]}
                min={control.min}
                max={control.max}
                step={"step" in control ? control.step : 1}
                aria-label={control.label[locale]}
                onValueChange={(value) => {
                  if (typeof value === "number") model.update(control.key, value);
                }}
              />
              <p className="text-[11px] leading-relaxed text-muted-foreground">
                {control.description[locale]}
              </p>
            </div>
          ))}
        </div>

        {model.background === "spectrum" && <LumenAnimationControls model={model} />}
      </div>

      {/* Sticky Export Footer */}
      <footer className="grid shrink-0 grid-cols-2 gap-2 border-t border-border/80 bg-background/95 p-4 backdrop-blur-md">
        <Button variant="glass" color="default" size="sm" onClick={() => void handleCopy("react")}>
          {model.copyMode === "react" ? (
            <Check data-icon="inline-start" className="size-3.5" />
          ) : (
            <Code2 data-icon="inline-start" className="size-3.5" />
          )}
          {model.copyMode === "react"
            ? isZh
              ? "已复制"
              : "Copied"
            : isZh
              ? "复制 React"
              : "Copy React"}
        </Button>
        <Button size="sm" onClick={() => void handleCopy("css")}>
          {model.copyMode === "css" ? (
            <Check data-icon="inline-start" className="size-3.5" />
          ) : (
            <Copy data-icon="inline-start" className="size-3.5" />
          )}
          {model.copyMode === "css" ? (isZh ? "已复制" : "Copied") : isZh ? "复制 CSS" : "Copy CSS"}
        </Button>
      </footer>
    </aside>
  );
}
