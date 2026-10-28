import { useState } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Combobox } from "@lorelum/lumen-ui/components/combobox";

const languages = ["TypeScript", "Python", "Rust"];
export default function Example() {
  const [value, setValue] = useState<string | null>("TypeScript");
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Combobox items={languages} value={value} onValueChange={setValue}>
        <Combobox.Control>
          <Combobox.Input aria-label="开发语言" placeholder="搜索语言…" />
          <Combobox.Clear />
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
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm text-muted-foreground">选择：{value ?? "未选择"}</span>
        <Button variant="flat" color="default" size="sm" onClick={() => setValue("TypeScript")}>
          重置
        </Button>
      </div>
    </div>
  );
}
