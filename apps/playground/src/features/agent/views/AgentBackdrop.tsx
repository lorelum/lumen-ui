import { cn } from "cn";

const fields = {
  navigation: [
    "-left-[35%] top-[12%] h-[65%] w-[170%] from-chart-3 via-chart-3/50",
    "-left-[45%] -bottom-[12%] h-[55%] w-[180%] from-chart-2 via-chart-2/50",
  ],
  header: [
    "left-[10%] -top-28 h-64 w-[38rem] from-primary via-primary/50",
    "right-[8%] -top-32 h-72 w-[32rem] from-chart-2 via-chart-2/50",
  ],
  conversation: ["-right-40 top-[12%] h-[42rem] w-[40rem] from-primary via-primary/40"],
  composer: [
    "-left-[8%] -top-[60%] h-[240%] w-[75%] from-chart-3 via-chart-3/50",
    "-right-[8%] -top-[40%] h-[220%] w-[75%] from-primary via-primary/50",
  ],
  inspector: [
    "-right-[30%] top-[6%] h-[70%] w-[150%] from-chart-2 via-chart-2/50",
    "-left-[15%] bottom-[2%] h-[45%] w-[130%] from-primary via-primary/50",
  ],
} as const;

export function AgentBackdrop({ region }: { region: keyof typeof fields }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 -z-10 forced-colors:hidden",
        // 正文没有玻璃填充遮挡，保留更安静的阅读底色。
        region === "conversation" ? "opacity-15 dark:opacity-25" : "opacity-45 dark:opacity-80",
      )}
    >
      {fields[region].map((position) => (
        <div
          key={position}
          className={cn("absolute bg-radial via-30% to-transparent to-70%", position)}
        />
      ))}
    </div>
  );
}
