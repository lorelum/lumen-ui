import { cn } from "cn";
import { useState } from "react";
import { AudioLines, Pause, Play } from "lucide-react";
import type { LumenParameters } from "../../model/parameters";
import { useMaterial } from "@lorelum/lumen-ui/themes";

export function LumenNoticeExample({ parameters }: { parameters: LumenParameters }) {
  const surface = useMaterial({ preset: "smoked", ...parameters }, { interactive: false });
  const [listening, setListening] = useState(true);
  return (
    <div
      {...surface}
      data-lumen-example="notice"
      className={cn(
        surface.className,
        "flex w-full max-w-[510px] items-center gap-[17px] px-[21px] py-[19px]",
      )}
      style={{ ...surface.style, borderRadius: parameters.radius }}
    >
      <AudioLines className="relative size-[30px] shrink-0 stroke-[1.65]" aria-hidden="true" />
      <div className="relative flex min-w-0 flex-1 flex-col gap-[5px]">
        <strong className="text-[13px] font-medium tracking-[-0.025em]">
          {listening ? "正在聆听" : "聆听已暂停"}
        </strong>
        <span className="text-[11px] leading-[1.6] opacity-70">
          {listening ? "把想法留下来，细节稍后整理。" : "准备好后，从刚才的想法继续。"}
        </span>
      </div>
      <button
        type="button"
        className="relative grid size-[34px] shrink-0 cursor-pointer place-items-center rounded-full border-0 bg-white/10 text-inherit transition-transform duration-[130ms] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--lumen-ink) motion-reduce:transition-none [&_svg]:size-3.5 [&_svg]:fill-current [&_svg]:stroke-[1.4]"
        aria-label={listening ? "暂停聆听" : "继续聆听"}
        onClick={() => setListening((value) => !value)}
      >
        {listening ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
      </button>
    </div>
  );
}
