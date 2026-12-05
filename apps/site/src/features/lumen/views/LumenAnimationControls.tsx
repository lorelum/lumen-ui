import { Slider } from "@lorelum/lumen-ui/components/slider";
import { Switch } from "@lorelum/lumen-ui/components/switch";
import { useSiteLocale } from "../../i18n/locale";
import type { LumenModel } from "../view-models/use-lumen";

export function LumenAnimationControls({ model }: { model: LumenModel }) {
  const isZh = useSiteLocale() === "zh";

  return (
    <section
      className="space-y-3.5 rounded-2xl border border-border/70 bg-muted/35 p-3.5"
      aria-labelledby="lumen-animation-heading"
    >
      <div className="flex items-center justify-between gap-3">
        <h2 id="lumen-animation-heading" className="text-xs font-medium text-foreground">
          {isZh ? "WebGPU 流体背景" : "WebGPU Fluid Motion"}
        </h2>
        <Switch
          size="sm"
          checked={model.animation.playing}
          onCheckedChange={(playing) => model.updateAnimation({ playing })}
          aria-label={isZh ? "开关流体动画" : "Toggle fluid motion"}
        />
      </div>

      <div className="space-y-3">
        <div className="space-y-1">
          <div className="flex items-center justify-between text-xs">
            <span className="text-muted-foreground">{isZh ? "流动速度" : "Flow speed"}</span>
            <span className="font-mono text-[11px] tabular-nums text-foreground">
              {model.animation.speed.toFixed(2)}×
            </span>
          </div>
          <Slider
            value={model.animation.speed}
            min={0.25}
            max={2}
            step={0.05}
            aria-label={isZh ? "流动速度" : "Flow speed"}
            onValueChange={(value) => {
              if (typeof value === "number") model.updateAnimation({ speed: value });
            }}
          />
        </div>

        <div className="space-y-1">
          <div className="flex items-center justify-between text-xs">
            <span className="text-muted-foreground">{isZh ? "流动幅度" : "Amplitude"}</span>
            <span className="font-mono text-[11px] tabular-nums text-foreground">
              {Math.round(model.animation.amplitude * 100)}%
            </span>
          </div>
          <Slider
            value={model.animation.amplitude}
            min={0}
            max={2}
            step={0.05}
            aria-label={isZh ? "流动幅度" : "Amplitude"}
            onValueChange={(value) => {
              if (typeof value === "number") model.updateAnimation({ amplitude: value });
            }}
          />
        </div>
      </div>
    </section>
  );
}
