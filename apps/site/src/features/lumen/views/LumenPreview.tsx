import { cn } from "cn";
import { Pause, Play } from "lucide-react";
import { useSiteLocale } from "../../i18n/locale";
import { AtmosphericCanvas } from "../../showcase/AtmosphericCanvas";
import tahoeFlow from "../assets/tahoe-flow.svg";
import { LumenSpectrumBackground } from "../background/LumenSpectrumBackground";
import { materialTargets } from "../model/examples";
import { backgrounds } from "../model/parameters";
import type { LumenModel } from "../view-models/use-lumen";
import { LumenActionExample } from "./examples/LumenActionExample";
import { LumenNoticeExample } from "./examples/LumenNoticeExample";
import { LumenPanelExample } from "./examples/LumenPanelExample";
import styles from "./LumenPreview.module.css";

export function LumenPreview({ model }: { model: LumenModel }) {
  const locale = useSiteLocale();
  const isZh = locale === "zh";

  return (
    <section
      className="relative flex min-h-[580px] min-w-0 flex-col overflow-hidden bg-muted max-[860px]:min-h-[680px]"
      data-background={model.background}
      aria-label={isZh ? "玻璃材质预览" : "Optical glass preview"}
    >
      {/* Dynamic Backdrop Layer */}
      {model.background === "mist" ? (
        <AtmosphericCanvas
          variant="hero"
          className="pointer-events-none !absolute inset-0 rounded-none border-0"
        >
          <span className="sr-only">Mist backdrop</span>
        </AtmosphericCanvas>
      ) : (
        <div
          className={cn("pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat", {
            "bg-[#0386be]": model.background === "spectrum",
            "bg-[#e8eef5] dark:bg-[#17191d]": model.background === "plain",
            [styles.gridBackground]: model.background === "grid",
          })}
          style={
            model.background === "spectrum" ? { backgroundImage: `url(${tahoeFlow})` } : undefined
          }
          aria-hidden="true"
        >
          {model.background === "spectrum" && (
            <LumenSpectrumBackground settings={model.animation} />
          )}
        </div>
      )}

      {/* Floating Target Switcher Dock (Top) */}
      <div className="relative z-10 flex justify-center px-4 pt-5">
        <div
          role="tablist"
          aria-label={isZh ? "选择预览样板" : "Select specimen target"}
          className="inline-flex items-center gap-1 rounded-full border border-black/[0.08] bg-white/80 p-1 shadow-[0_8px_28px_-12px_rgba(0,0,0,0.18)] backdrop-blur-md dark:border-white/12 dark:bg-zinc-900/80"
        >
          {materialTargets.map((target) => {
            const active = model.selectedTarget === target.id;
            return (
              <button
                key={target.id}
                role="tab"
                type="button"
                aria-selected={active}
                data-lumen-action=""
                onClick={() => model.selectTarget(target.id)}
                className={cn(
                  "h-7 rounded-full px-3.5 text-xs font-medium transition-all",
                  active
                    ? "bg-foreground text-background shadow-xs"
                    : "text-foreground/75 hover:text-foreground",
                )}
              >
                {target.name[locale]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Live Specimen Stage */}
      <div className="relative flex min-h-0 flex-1 overflow-x-hidden overflow-y-auto">
        <div className="m-auto flex w-full max-w-[560px] flex-col items-center gap-7 px-6 py-8">
          {materialTargets.map((target) => {
            const active = model.selectedTarget === target.id;
            return (
              <div
                key={target.id}
                data-editing={active}
                onPointerDownCapture={() => model.selectTarget(target.id)}
                onFocusCapture={() => model.selectTarget(target.id)}
                className={cn(
                  "flex w-full justify-center rounded-[36px] p-2 transition-[box-shadow] duration-200",
                  active
                    ? "ring-2 ring-white/80 ring-offset-2 ring-offset-transparent dark:ring-white/45"
                    : "ring-1 ring-transparent hover:ring-white/40 dark:hover:ring-white/20",
                )}
              >
                {target.id === "button" && (
                  <LumenActionExample parameters={model.materials.button.parameters} />
                )}
                {target.id === "panel" && (
                  <LumenPanelExample parameters={model.materials.panel.parameters} />
                )}
                {target.id === "notice" && (
                  <LumenNoticeExample parameters={model.materials.notice.parameters} />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Floating Background Switcher Dock (Bottom) */}
      <div className="relative z-10 flex justify-center px-4 pb-5">
        <div className="inline-flex items-center gap-1 rounded-full border border-black/[0.08] bg-white/80 p-1 shadow-[0_8px_28px_-12px_rgba(0,0,0,0.18)] backdrop-blur-md dark:border-white/12 dark:bg-zinc-900/80">
          {backgrounds.map((bg) => {
            const active = model.background === bg.value;
            return (
              <button
                key={bg.value}
                type="button"
                data-lumen-action=""
                aria-pressed={active}
                onClick={() => model.setBackground(bg.value)}
                className={cn(
                  "h-7 rounded-full px-3 text-xs font-medium transition-all",
                  active
                    ? "bg-foreground text-background shadow-xs"
                    : "text-foreground/75 hover:text-foreground",
                )}
              >
                {bg.label[locale]}
              </button>
            );
          })}
          {model.background === "spectrum" && (
            <>
              <span className="mx-0.5 h-3.5 w-px bg-border" aria-hidden="true" />
              <button
                type="button"
                data-lumen-action=""
                aria-label={
                  model.animation.playing
                    ? isZh
                      ? "暂停流光"
                      : "Pause spectrum"
                    : isZh
                      ? "播放流光"
                      : "Play spectrum"
                }
                onClick={() => model.updateAnimation({ playing: !model.animation.playing })}
                className="inline-flex size-7 items-center justify-center rounded-full text-foreground/80 transition-colors hover:bg-black/5 hover:text-foreground dark:hover:bg-white/10"
              >
                {model.animation.playing ? <Pause size={12} /> : <Play size={12} />}
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
