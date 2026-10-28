import { Combobox } from "@lorelum/lumen-ui/components/combobox";

const languages = ["TypeScript", "Python", "Rust"];
export default function Example() {
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      {(["sm", "default", "lg"] as const).map((size) => (
        <div key={size} className="flex flex-col gap-2">
          <span className="text-sm text-muted-foreground">
            {size === "sm" ? "Small" : size === "lg" ? "Large" : "Default"}
          </span>
          <Combobox items={languages}>
            <Combobox.Control size={size}>
              <Combobox.Input aria-label={`${size} 语言`} placeholder="搜索语言…" />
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
