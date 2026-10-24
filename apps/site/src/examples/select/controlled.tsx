import { useState } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Select } from "@lorelum/lumen-ui/components/select";

const languages = [
  { value: "en", label: "English" },
  { value: "zh", label: "Chinese" },
  { value: "ja", label: "Japanese" },
];

export default function SelectControlled() {
  const [language, setLanguage] = useState("en");

  return (
    <div className="flex flex-wrap items-end gap-3">
      <Select
        items={languages}
        value={language}
        onValueChange={(nextValue) => {
          if (nextValue !== null) setLanguage(nextValue);
        }}
      >
        <Select.Trigger aria-label="Language">
          <Select.Value />
        </Select.Trigger>
        <Select.Content>
          <Select.Group>
            {languages.map((item) => (
              <Select.Item key={item.value} value={item.value}>
                {item.label}
              </Select.Item>
            ))}
          </Select.Group>
        </Select.Content>
      </Select>
      <Button variant="glass" color="default" onClick={() => setLanguage("en")}>
        Reset
      </Button>
    </div>
  );
}
