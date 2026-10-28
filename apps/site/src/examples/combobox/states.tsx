import { Combobox } from "@lorelum/lumen-ui/components/combobox";

const languages = ["TypeScript", "Python", "Rust"];
export default function Example() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      {(["disabled", "readOnly"] as const).map((state) => (
        <div key={state} className="flex flex-col gap-2">
          <span className="text-sm text-muted-foreground">
            {state === "disabled" ? "Disabled" : "Read only"}
          </span>
          <Combobox
            items={languages}
            defaultValue="TypeScript"
            disabled={state === "disabled"}
            readOnly={state === "readOnly"}
          >
            <Combobox.Control>
              <Combobox.Input aria-label={state} />
              <Combobox.Clear />
              <Combobox.Trigger />
            </Combobox.Control>
            <Combobox.Content>
              <Combobox.List>
                {(item: string) => (
                  <Combobox.Item key={item} value={item}>
                    {item}
                  </Combobox.Item>
                )}
              </Combobox.List>
            </Combobox.Content>
          </Combobox>
        </div>
      ))}
    </div>
  );
}
