import { cn } from "cn";
import tahoeFlow from "../assets/tahoe-flow.svg";
import styles from "./LumenPreview.module.css";
import type { LumenModel } from "../view-models/use-lumen";
import { LumenSpectrumBackground } from "../background/LumenSpectrumBackground";
import { LumenActionExample } from "./examples/LumenActionExample";
import { LumenPanelExample } from "./examples/LumenPanelExample";
import { LumenNoticeExample } from "./examples/LumenNoticeExample";
import { materialTargets } from "../model/examples";

export function LumenPreview({ model }: { model: LumenModel }) {
  return (
    <section
      className="group/preview relative grid min-w-0 place-items-center overflow-hidden bg-[#bccdda] max-[759px]:h-[760px]"
      data-background={model.background}
      aria-label="玻璃材质预览"
    >
      <div
        className={cn("pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat", {
          "bg-[#0386be]": model.background === "spectrum",
          "bg-[#cddfee]": model.background === "plain",
          [styles.gridBackground]: model.background === "grid",
        })}
        style={
          model.background === "spectrum" ? { backgroundImage: `url(${tahoeFlow})` } : undefined
        }
        aria-hidden="true"
      >
        {model.background === "spectrum" && <LumenSpectrumBackground settings={model.animation} />}
      </div>
      <div className="relative flex size-full min-h-0 overflow-x-hidden overflow-y-auto">
        <div className="m-auto flex w-full max-w-[590px] flex-col items-center gap-[30px] px-7 py-9 max-[759px]:gap-[25px] max-[759px]:px-5">
          {materialTargets.map((target) => (
            <div
              className="flex w-full flex-col items-center gap-[11px]"
              key={target.id}
              data-editing={model.selectedTarget === target.id}
              onPointerDownCapture={() => model.selectTarget(target.id)}
              onFocusCapture={() => model.selectTarget(target.id)}
            >
              <div className="flex items-center justify-center gap-[9px] text-[10px] tracking-[0.04em] text-white/75 text-shadow-[0_1px_8px_rgb(12_35_45_/_0.2)] group-data-[background=plain]/preview:text-[#46566c] group-data-[background=grid]/preview:text-[#46566c] group-data-[background=plain]/preview:text-shadow-none group-data-[background=grid]/preview:text-shadow-none">
                <span>{target.name}</span>
                {model.selectedTarget === target.id && (
                  <span className="flex items-center gap-1.5 text-[9px] text-white before:size-[3px] before:rounded-full before:bg-current before:content-[''] group-data-[background=plain]/preview:text-[#244f80] group-data-[background=grid]/preview:text-[#244f80]">
                    调整中
                  </span>
                )}
              </div>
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
          ))}
        </div>
      </div>
    </section>
  );
}
