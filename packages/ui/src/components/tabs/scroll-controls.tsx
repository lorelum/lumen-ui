import { cn } from "cn";
export function TabsScrollControls({
  vertical,
  previous,
  next,
  onScroll,
}: {
  vertical: boolean;
  previous: boolean;
  next: boolean;
  onScroll: (direction: -1 | 1) => void;
}) {
  return (
    <span
      data-slot="tabs-scroll-controls"
      className="pointer-events-none absolute inset-0 z-20 rounded-[inherit]"
    >
      {([-1, 1] as const).map((direction) => {
        const visible = direction === -1 ? previous : next;
        return (
          <button
            data-lumen-action=""
            key={direction}
            type="button"
            tabIndex={-1}
            disabled={!visible}
            aria-label={direction === -1 ? "向前滚动标签" : "向后滚动标签"}
            className={cn(
              "pointer-events-auto absolute grid place-items-center text-foreground transition-opacity disabled:pointer-events-none disabled:opacity-0",
              vertical ? "inset-x-0 h-7" : "inset-y-0 w-7",
              direction === -1
                ? vertical
                  ? "top-0 rounded-t-[inherit]"
                  : "left-0 rounded-l-[inherit]"
                : vertical
                  ? "bottom-0 rounded-b-[inherit]"
                  : "right-0 rounded-r-[inherit]",
            )}
            onPointerDown={(event) => event.preventDefault()}
            onClick={() => onScroll(direction)}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className={cn(
                "size-5",
                vertical && "rotate-90",
                direction === 1 && "rotate-180",
                vertical && direction === 1 && "rotate-270",
              )}
              aria-hidden="true"
            >
              <path d="m14 6-6 6 6 6" />
            </svg>
          </button>
        );
      })}
    </span>
  );
}
