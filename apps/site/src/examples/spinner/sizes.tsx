import { Spinner } from "@lorelum/lumen-ui/components/spinner";

export default function Example() {
  return (
    <div className="flex items-center gap-8">
      {(["sm", "default", "lg"] as const).map((size) => (
        <div key={size} className="flex flex-col items-center gap-3">
          <Spinner size={size} label={null} />
          <span className="text-sm text-muted-foreground">
            {size === "sm" ? "Small" : size === "lg" ? "Large" : "Default"}
          </span>
        </div>
      ))}
    </div>
  );
}
