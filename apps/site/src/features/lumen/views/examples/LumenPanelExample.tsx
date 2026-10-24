import { cn } from "cn";
import { useState } from "react";
import { ArrowUpRight, Check, Layers3 } from "lucide-react";
import type { LumenParameters } from "../../model/parameters";
import { useMaterial } from "@lorelum/lumen-ui/themes";
import { Button } from "@lorelum/lumen-ui/components/button";

export function LumenPanelExample({ parameters }: { parameters: LumenParameters }) {
  const surface = useMaterial({ preset: "panel", ...parameters }, { interactive: false });
  const [state, setState] = useState<"ready" | "draft" | "published">("ready");
  const published = state === "published";
  return (
    <section
      {...surface}
      data-lumen-example="panel"
      className={cn(surface.className, "w-full max-w-[440px] p-[30px] max-[759px]:p-[25px]")}
      style={{ ...surface.style, borderRadius: parameters.radius }}
      aria-labelledby="lumen-panel-title"
    >
      <div className="relative flex flex-col">
        <div
          className="mb-[23px] grid size-[42px] place-items-center rounded-[14px] bg-white/55 text-brand-ink shadow-[inset_0_1px_0_rgb(255_255_255_/_0.75)] [&_svg]:size-[22px] [&_svg]:stroke-[1.6]"
          aria-hidden="true"
        >
          {published ? <Check /> : <Layers3 />}
        </div>
        <h2
          className="m-0 text-2xl leading-[1.35] font-[550] tracking-[-0.035em]"
          id="lumen-panel-title"
        >
          {published ? "更新已发布" : "发布这次更新？"}
        </h2>
        <p className="mt-3 max-w-[300px] text-[13px] leading-[1.85] opacity-65">
          {published
            ? "这次更新已同步至你的工作空间。"
            : "新组件与样式将同步到工作空间，团队成员可以立即使用。"}
        </p>
        <div className="mt-6 flex items-center justify-between gap-5 border-t border-current/10 py-[15px] text-xs">
          <span className="opacity-55">工作空间</span>
          <strong className="font-medium tracking-[-0.02em]">Lorelum</strong>
        </div>
        <div className="mt-[9px] flex gap-2.5">
          {published ? (
            <Button
              type="button"
              variant="flat"
              color="default"
              className="flex-1"
              onClick={() => setState("ready")}
            >
              返回编辑
            </Button>
          ) : (
            <>
              <Button
                type="button"
                variant="flat"
                color="default"
                className="flex-1"
                onClick={() => setState("draft")}
              >
                稍后处理
              </Button>
              <Button
                type="button"
                color="primary"
                className="flex-1"
                onClick={() => setState("published")}
              >
                发布更新
                <ArrowUpRight data-icon="inline-end" aria-hidden="true" />
              </Button>
            </>
          )}
        </div>
        {state === "draft" && (
          <span className="mt-3.5 text-[11px] opacity-65" role="status">
            已保留草稿，可以继续调整。
          </span>
        )}
      </div>
    </section>
  );
}
