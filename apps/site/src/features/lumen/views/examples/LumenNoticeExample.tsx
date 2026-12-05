import { useState } from "react";
import { cn } from "cn";
import { AudioLines, Pause, Play } from "lucide-react";
import { Shimmer } from "@lorelum/lumen-ui/components/shimmer";
import { useMaterial } from "@lorelum/lumen-ui/themes";
import { useSiteLocale } from "../../../i18n/locale";
import type { LumenParameters } from "../../model/parameters";

export function LumenNoticeExample({ parameters }: { parameters: LumenParameters }) {
  const isZh = useSiteLocale() === "zh";
  const surface = useMaterial({ preset: "smoked", ...parameters }, { interactive: false });
  const [listening, setListening] = useState(true);

  return (
    <div
      {...surface}
      data-lumen-example="notice"
      className={cn(surface.className, "flex w-full max-w-[480px] items-center gap-4 px-5 py-4")}
      style={{ ...surface.style, borderRadius: parameters.radius }}
    >
      <AudioLines className="relative size-7 shrink-0 stroke-[1.65]" aria-hidden="true" />
      <div className="relative flex min-w-0 flex-1 flex-col gap-1">
        <Shimmer active={listening} className="text-[13px] font-medium tracking-[-0.02em]">
          {listening
            ? isZh
              ? "正在聆听"
              : "Listening…"
            : isZh
              ? "聆听已暂停"
              : "Voice capture paused"}
        </Shimmer>
        <span className="text-[11px] leading-relaxed opacity-70">
          {listening
            ? isZh
              ? "把想法直接说出来，细节稍后整理。"
              : "Capture ideas directly; organize details later."
            : isZh
              ? "准备好后，从刚才的进度继续。"
              : "Resume whenever you are ready."}
        </span>
      </div>
      <button
        type="button"
        data-lumen-action=""
        className="relative grid size-9 shrink-0 place-items-center rounded-full border-0 bg-white/12 text-inherit transition-transform duration-150 hover:bg-white/20 active:scale-95 [&_svg]:size-3.5 [&_svg]:fill-current"
        aria-label={
          listening
            ? isZh
              ? "暂停聆听"
              : "Pause listening"
            : isZh
              ? "继续聆听"
              : "Resume listening"
        }
        onClick={() => setListening((value) => !value)}
      >
        {listening ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
      </button>
    </div>
  );
}
