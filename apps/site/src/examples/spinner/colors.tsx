import { Spinner } from "@lorelum/lumen-ui/components/spinner";

export default function Example() {
  return (
    <div className="flex flex-wrap items-center gap-8">
      {(["default", "primary", "danger", "var(--chart-2)"] as const).map((color) => (
        <div key={color} className="flex flex-col items-center gap-3">
          <Spinner color={color} label={null} />
          <span className="text-sm text-muted-foreground">
            {color === "default"
              ? "Default"
              : color === "primary"
                ? "Primary"
                : color === "danger"
                  ? "Danger"
                  : "Custom"}
          </span>
        </div>
      ))}
    </div>
  );
}
