import { Combobox } from "@lorelum/lumen-ui/components/combobox";

const languages = ["TypeScript", "Python", "Rust"];
export default function Example() {
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      {(["glass", "flat"] as const).map((variant) => (
        <div key={variant} className="flex flex-col gap-2">
          <span className="text-sm text-muted-foreground">
            {variant === "glass" ? "Glass" : "Flat"}
          </span>
          <Combobox items={languages}>
            <Combobox.Control variant={variant}>
              <Combobox.Input aria-label={`${variant} 语言`} placeholder="搜索语言…" />
              <Combobox.Trigger />
            </Combobox.Control>
            <Combobox.Content>
              <Combobox.Empty />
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
