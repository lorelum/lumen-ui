import { Combobox } from "@lorelum/lumen-ui/components/combobox";

const languages = ["TypeScript", "JavaScript", "Python", "Rust", "Go"];

export default function Example() {
  return (
    <div className="w-full max-w-sm">
      <Combobox items={languages} multiple defaultValue={["TypeScript"]}>
        <Combobox.Control>
          <Combobox.Chips>
            <Combobox.Value>
              {(values: string[]) =>
                values.map((value) => (
                  <Combobox.Chip key={value} removeLabel={`移除 ${value}`}>
                    {value}
                  </Combobox.Chip>
                ))
              }
            </Combobox.Value>
            <Combobox.Input aria-label="添加开发语言" placeholder="添加语言…" />
          </Combobox.Chips>
          <Combobox.Clear />
          <Combobox.Trigger />
        </Combobox.Control>
        <Combobox.Content>
          <Combobox.Empty />
          <Combobox.List>
            {(language: string) => (
              <Combobox.Item key={language} value={language}>
                {language}
              </Combobox.Item>
            )}
          </Combobox.List>
        </Combobox.Content>
      </Combobox>
    </div>
  );
}
