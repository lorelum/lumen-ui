import { DatePicker } from "@lorelum/lumen-ui/components/date-picker";

export default function Example() {
  return (
    <DatePicker
      mode="range"
      label="入住日期"
      endLabel="离店日期"
      min={1}
      max={14}
      defaultValue={{ from: new Date(2026, 10, 12), to: new Date(2026, 10, 15) }}
      calendarProps={{ numberOfMonths: 2 }}
      className="w-[36rem] max-w-full"
    />
  );
}
