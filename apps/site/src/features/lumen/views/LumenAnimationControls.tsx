import { Pause, Play } from "lucide-react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Field, FieldGroup, FieldLabel } from "@lorelum/lumen-ui/components/field";
import type { LumenModel } from "../view-models/use-lumen";

export function LumenAnimationControls({ model }: { model: LumenModel }) {
  return (
    <section className="border-y border-border py-4" aria-labelledby="lumen-animation-heading">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 id="lumen-animation-heading" className="text-xs font-medium">
          背景动画
        </h2>
        <Button
          size="sm"
          variant="glass"
          color="default"
          onClick={() => model.updateAnimation({ playing: !model.animation.playing })}
        >
          {model.animation.playing ? (
            <Pause data-icon="inline-start" />
          ) : (
            <Play data-icon="inline-start" />
          )}
          {model.animation.playing ? "暂停背景" : "播放背景"}
        </Button>
      </div>
      <FieldGroup>
        <Field>
          <div className="flex items-center justify-between gap-4">
            <FieldLabel htmlFor="lumen-speed">流动速度</FieldLabel>
            <output
              className="font-mono text-[11px] text-muted-foreground tabular-nums"
              htmlFor="lumen-speed"
            >
              {model.animation.speed.toFixed(2)}
              <span className="ml-[3px]">×</span>
            </output>
          </div>
          <input
            id="lumen-speed"
            className="m-0 block h-5 w-full cursor-pointer p-0 accent-brand-ink focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring"
            type="range"
            min={0.25}
            max={2}
            step={0.05}
            value={model.animation.speed}
            onChange={(event) => model.updateAnimation({ speed: event.target.valueAsNumber })}
          />
        </Field>
        <Field>
          <div className="flex items-center justify-between gap-4">
            <FieldLabel htmlFor="lumen-amplitude">流动幅度</FieldLabel>
            <output
              className="font-mono text-[11px] text-muted-foreground tabular-nums"
              htmlFor="lumen-amplitude"
            >
              {Math.round(model.animation.amplitude * 100)}
              <span className="ml-[3px]">%</span>
            </output>
          </div>
          <input
            id="lumen-amplitude"
            className="m-0 block h-5 w-full cursor-pointer p-0 accent-brand-ink focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring"
            type="range"
            min={0}
            max={2}
            step={0.05}
            value={model.animation.amplitude}
            onChange={(event) => model.updateAnimation({ amplitude: event.target.valueAsNumber })}
          />
        </Field>
      </FieldGroup>
    </section>
  );
}
