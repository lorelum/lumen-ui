import { Button } from "@lorelum/lumen-ui/components/button";
export default function Materials() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button color="default" material="clear">
        Clear
      </Button>
      <Button color="default" material="balanced">
        Balanced
      </Button>
      <Button color="default" material="tinted">
        Tinted
      </Button>
      <Button
        color="default"
        material={{
          preset: "tinted",
          tint: "var(--destructive)",
          foreground: "var(--primary-foreground)",
        }}
      >
        Custom Tint
      </Button>
    </div>
  );
}
