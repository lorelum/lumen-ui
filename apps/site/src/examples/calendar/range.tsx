import { useState } from "react";
import { Calendar, type DateRange } from "@lorelum/lumen-ui/components/calendar";

export default function CalendarRange() {
  const [range, setRange] = useState<DateRange>();
  return (
    <Calendar
      mode="range"
      selected={range}
      onSelect={setRange}
      numberOfMonths={2}
      min={2}
      max={7}
      footer={
        range?.from && range.to
          ? `${range.from.toLocaleDateString("zh-CN")} — ${range.to.toLocaleDateString("zh-CN")}`
          : "请选择起止日期，相隔 2–7 晚"
      }
    />
  );
}
