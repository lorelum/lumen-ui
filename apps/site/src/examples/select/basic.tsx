import { Select } from "@lorelum/lumen-ui/components/select";

const fruits = [
  { value: "apple", label: "Apple" },
  { value: "banana", label: "Banana" },
  { value: "orange", label: "Orange" },
];

export default function SelectBasic() {
  return (
    <Select items={fruits}>
      <Select.Trigger aria-label="Fruit">
        <Select.Value placeholder="Select a Fruit" />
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
  );
}
