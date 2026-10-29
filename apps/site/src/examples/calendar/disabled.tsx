import { Calendar } from "@lorelum/lumen-ui/components/calendar";

export default function CalendarDisabled() {
  return (
    <Calendar
      mode="range"
      disabled={{ dayOfWeek: [0, 6] }}
      excludeDisabled
      footer="周末不可选，日期区间不能跨过周末"
    />
  );
}
