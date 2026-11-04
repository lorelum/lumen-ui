export function AgentBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden forced-colors:hidden"
    >
      <div className="absolute -left-48 top-[8%] h-[42rem] w-[44rem] rotate-12 bg-radial from-chart-3/20 via-chart-3/8 via-30% to-transparent to-70% dark:from-chart-3/16 dark:via-chart-3/6" />
      <div className="absolute -right-64 -top-48 h-[44rem] w-[52rem] -rotate-12 bg-radial from-primary/20 via-primary/8 via-35% to-transparent to-70% dark:from-primary/16 dark:via-primary/6" />
      <div className="absolute -bottom-72 left-[8%] h-[38rem] w-[48rem] rotate-12 bg-radial from-chart-3/25 via-chart-3/10 via-30% to-transparent to-70% dark:from-chart-3/18 dark:via-chart-3/6" />
      <div className="absolute -bottom-64 -right-32 h-[34rem] w-[42rem] -rotate-12 bg-radial from-chart-2/25 via-chart-2/10 via-30% to-transparent to-70% dark:from-chart-2/18 dark:via-chart-2/6" />
    </div>
  );
}
