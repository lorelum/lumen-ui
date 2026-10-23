import { CssColorInput } from "../../appearance/CssColorInput";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, Check, Copy, RotateCcw } from "lucide-react";
import { Button } from "@lorelum/lumen-ui/components/button";
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldDescription,
} from "@lorelum/lumen-ui/components/field";
import { backgrounds, parameterControls, type LumenBackground } from "../model/parameters";
import { materialTargets } from "../model/examples";
import { LumenPresetControl } from "./LumenPresetControl";
import { LumenAnimationControls } from "./LumenAnimationControls";
import type { LumenModel } from "../view-models/use-lumen";

export function LumenControls({ model }: { model: LumenModel }) {
  return (
    <aside
      className="min-h-0 overflow-y-auto border-l border-border bg-background max-[759px]:overflow-visible max-[759px]:border-t max-[759px]:border-l-0"
      aria-label="材质参数"
    >
      <div className="p-7 pb-6 max-[759px]:mx-auto max-[759px]:max-w-[520px] [@media(min-width:760px)_and_(max-height:850px)]:py-5">
        <header>
          <Link
            to="/"
            className="inline-flex items-center gap-[7px] text-[11px] text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft size={14} />
            返回 LumenUI
          </Link>
          <div className="mt-[29px] flex items-baseline gap-2.5 [@media(min-width:760px)_and_(max-height:850px)]:mt-[18px]">
            <h1 className="text-[27px] leading-[1.2] font-medium tracking-[-0.06em]">Lumen</h1>
            <span className="text-[11px] text-muted-foreground">材质实验</span>
          </div>
          <p className="mt-2.5 text-xs leading-[1.8] text-muted-foreground">
            调整材质参数，预览组件效果。
          </p>
        </header>
        <FieldGroup className="mt-8 gap-[25px] [@media(min-width:760px)_and_(max-height:850px)]:mt-6 [@media(min-width:760px)_and_(max-height:850px)]:gap-[18px]">
          <Field>
            <FieldLabel htmlFor="lumen-target">调整对象</FieldLabel>
            <select
              id="lumen-target"
              className="h-[34px] w-full rounded-lg border border-input bg-card px-2.5 text-xs text-foreground focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring"
              value={model.selectedTarget}
              onChange={(event) => {
                const target = materialTargets.find((item) => item.id === event.target.value);
                if (target) model.selectTarget(target.id);
              }}
            >
              {materialTargets.map((target) => (
                <option key={target.id} value={target.id}>
                  {target.name}
                </option>
              ))}
            </select>
          </Field>
          <LumenPresetControl model={model} />
          <Field>
            <FieldLabel htmlFor="lumen-background">预览背景</FieldLabel>
            <select
              id="lumen-background"
              className="h-[34px] w-full rounded-lg border border-input bg-card px-2.5 text-xs text-foreground focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring"
              value={model.background}
              onChange={(event) => model.setBackground(event.target.value as LumenBackground)}
            >
              {backgrounds.map((background) => (
                <option key={background.value} value={background.value}>
                  {background.label}
                </option>
              ))}
            </select>
          </Field>
          {model.background === "spectrum" && <LumenAnimationControls model={model} />}
          <Field>
            <div className="flex items-center justify-between gap-4">
              <FieldLabel htmlFor="lumen-tint">玻璃染色</FieldLabel>
              <output
                className="font-mono text-[11px] text-muted-foreground tabular-nums"
                htmlFor="lumen-tint"
              >
                {model.parameters.tint}
              </output>
            </div>
            <CssColorInput
              id="lumen-tint"
              className="h-[30px] w-full cursor-pointer rounded-[7px] border border-input bg-card p-[3px] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring [&::-webkit-color-swatch-wrapper]:p-0 [&::-webkit-color-swatch]:rounded-[3px] [&::-webkit-color-swatch]:border-0 [&::-moz-color-swatch]:rounded-[3px] [&::-moz-color-swatch]:border-0"
              value={model.parameters.tint}
              onValueChange={(value) => model.update("tint", value)}
            />
          </Field>
          {parameterControls.map((control) => (
            <Field key={control.key}>
              <div className="flex items-center justify-between gap-4">
                <FieldLabel htmlFor={`lumen-${control.key}`}>{control.label}</FieldLabel>
                <output
                  className="font-mono text-[11px] text-muted-foreground tabular-nums"
                  htmlFor={`lumen-${control.key}`}
                >
                  {model.parameters[control.key]}
                  <span className="ml-[3px]">{control.unit}</span>
                </output>
              </div>
              <input
                id={`lumen-${control.key}`}
                className="m-0 block h-5 w-full cursor-pointer p-0 accent-brand-ink focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring"
                type="range"
                min={control.min}
                max={control.max}
                step={"step" in control ? control.step : 1}
                value={model.parameters[control.key]}
                aria-describedby={`lumen-${control.key}-description`}
                onChange={(event) => model.update(control.key, event.target.valueAsNumber)}
              />
              <FieldDescription id={`lumen-${control.key}-description`}>
                {control.description}
              </FieldDescription>
            </Field>
          ))}
        </FieldGroup>
        <footer className="mt-[30px] grid grid-cols-2 gap-2 [@media(min-width:760px)_and_(max-height:850px)]:mt-6">
          <Button variant="glass" color="default" onClick={model.reset}>
            <RotateCcw data-icon="inline-start" />
            重置当前预设
          </Button>
          <Button onClick={() => void model.copy()}>
            {model.copyStatus === "copied" ? (
              <Check data-icon="inline-start" />
            ) : (
              <Copy data-icon="inline-start" />
            )}
            {model.copyStatus === "copied" ? "已复制" : "复制 CSS"}
          </Button>
          {model.copyStatus === "failed" && (
            <p className="col-span-full text-[11px] text-destructive" role="status">
              复制失败，请允许浏览器访问剪贴板后重试。
            </p>
          )}
        </footer>
        <p className="mt-[18px] text-[10px] leading-[1.8] text-muted-foreground">
          点击左侧样板或选择调整对象。各案例独立保留参数；背景动画单独控制。
        </p>
      </div>
    </aside>
  );
}
