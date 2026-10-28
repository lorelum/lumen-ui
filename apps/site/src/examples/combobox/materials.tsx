import { Combobox } from "@lorelum/lumen-ui/components/combobox";

const languages = ["TypeScript", "JavaScript", "Python", "Rust", "Go"];

export default function Example() {
  return (
    <div className="w-full max-w-sm">
      <Combobox items={languages}>
        <Combobox.Control material="clear">
          <Combobox.Input aria-label="开发语言" placeholder="搜索语言…" />
          <Combobox.Clear />
          <Combobox.Trigger />
        </Combobox.Control>
        <Combobox.Content material={{ preset: "panel", transmission: 15 }}>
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
