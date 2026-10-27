import { Spinner } from "@lorelum/lumen-ui/components/spinner";

export default function SpinnerSpeed() {
  return (
    <div className="flex items-center gap-8">
      {[0.5, 1, 2].map((speed) => (
        <div key={speed} className="flex flex-col items-center gap-3">
          <Spinner speed={speed} label={null} />
          <span className="text-sm text-muted-foreground">{speed}×</span>
        </div>
      ))}
    </div>
  );
}
