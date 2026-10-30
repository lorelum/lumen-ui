import { DatePicker } from "@lorelum/lumen-ui/components/date-picker";

export default function Example() {
  return (
    <div className="flex w-80 max-w-full flex-col gap-5">
      <DatePicker label="Disabled" disabled defaultValue={new Date(2026, 10, 12)} />
      <DatePicker label="Read Only" readOnly defaultValue={new Date(2026, 10, 12)} />
      <DatePicker
        label="截止日期"
        error="该日期已被占用，请重新选择。"
        defaultValue={new Date(2026, 10, 12)}
      />
    </div>
  );
}
