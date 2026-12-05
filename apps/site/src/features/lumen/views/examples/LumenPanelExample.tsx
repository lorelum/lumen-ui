import { useState } from "react";
import { cn } from "cn";
import { ArrowUpRight, Check, Layers3 } from "lucide-react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { useMaterial } from "@lorelum/lumen-ui/themes";
import { useSiteLocale } from "../../../i18n/locale";
import type { LumenParameters } from "../../model/parameters";

export function LumenPanelExample({ parameters }: { parameters: LumenParameters }) {
  const isZh = useSiteLocale() === "zh";
  const surface = useMaterial({ preset: "panel", ...parameters }, { interactive: false });
  const [state, setState] = useState<"ready" | "draft" | "published">("ready");
  const published = state === "published";

  return (
    <section
      {...surface}
      data-lumen-example="panel"
      className={cn(surface.className, "w-full max-w-[430px] p-7 max-[759px]:p-6")}
      style={{ ...surface.style, borderRadius: parameters.radius }}
      aria-labelledby="lumen-panel-title"
    >
      <div className="relative flex flex-col">
        <div
          className="mb-5 grid size-10 place-items-center rounded-xl bg-white/55 text-brand-ink shadow-[inset_0_1px_0_rgb(255_255_255_/_0.75)] dark:bg-white/10 [&_svg]:size-5 [&_svg]:stroke-[1.7]"
          aria-hidden="true"
        >
          {published ? <Check /> : <Layers3 />}
        </div>
        <h2
          className="m-0 text-xl leading-snug font-semibold tracking-[-0.03em]"
          id="lumen-panel-title"
        >
          {published
            ? isZh
              ? "更新已发布"
              : "Release published"
            : isZh
              ? "发布这次更新？"
              : "Publish this release?"}
        </h2>
        <p className="mt-2 max-w-[320px] text-[13px] leading-relaxed opacity-70">
          {published
            ? isZh
              ? "最新组件与材质配方已同步至工作空间。"
              : "Updated components and material tokens are now live."
            : isZh
              ? "新组件与 Linen 材质将立即同步给所有协作者。"
              : "Updated components and Linen surfaces will sync to your workspace."}
        </p>
        <div className="mt-5 flex items-center justify-between gap-5 border-t border-current/10 py-3.5 text-xs">
          <span className="opacity-60">{isZh ? "工作空间" : "Workspace"}</span>
          <strong className="font-medium tracking-[-0.02em]">Lorelum</strong>
        </div>
        <div className="mt-2 flex gap-2.5">
          {published ? (
            <Button
              type="button"
              variant="flat"
              color="default"
              className="flex-1"
              onClick={() => setState("ready")}
            >
              {isZh ? "返回编辑" : "Back to edit"}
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
                {isZh ? "稍后处理" : "Later"}
              </Button>
              <Button
                type="button"
                color="primary"
                className="flex-1"
                onClick={() => setState("published")}
              >
                {isZh ? "发布更新" : "Publish"}
                <ArrowUpRight data-icon="inline-end" aria-hidden="true" />
              </Button>
            </>
          )}
        </div>
        {state === "draft" && (
          <span className="mt-3 text-[11px] opacity-65" role="status">
            {isZh ? "已保留草稿，可以继续调整参数。" : "Draft saved — keep tuning parameters."}
          </span>
        )}
      </div>
    </section>
  );
}
