import { useState } from "react";
import { Calendar } from "@lorelum/lumen-ui/components/calendar";

export default function CalendarControlled() {
  const [date, setDate] = useState<Date>();
  return (
    <Calendar
      mode="single"
      selected={date}
      onSelect={setDate}
      footer={date ? `已选：${date.toLocaleDateString("zh-CN")}` : "请选择一个日期"}
    />
  );
}
