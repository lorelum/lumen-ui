import { Select } from "@lorelum/lumen-ui/components/select";

const fruits = [
  { value: "apple", label: "Apple" },
  { value: "banana", label: "Banana" },
  { value: "orange", label: "Orange" },
];
const options = [
  { value: "sm", label: "Small" },
  { value: "default", label: "Default" },
  { value: "lg", label: "Large" },
] as const;

export default function SelectSizes() {
  return (
    <div className="flex flex-wrap items-end gap-4">
      {options.map((option) => (
        <div key={option.value} className="flex flex-col gap-2">
          <span className="text-sm font-medium">{option.label}</span>
          <Select items={fruits} defaultValue="apple">
            <Select.Trigger className="w-40" size={option.value} aria-label={option.label}>
              <Select.Value />
            </Select.Trigger>
            <Select.Content>
              <Select.Group>
                {fruits.map((fruit) => (
                  <Select.Item key={fruit.value} value={fruit.value}>
                    {fruit.label}
                  </Select.Item>
                ))}
              </Select.Group>
            </Select.Content>
          </Select>
        </div>
      ))}
    </div>
  );
}
