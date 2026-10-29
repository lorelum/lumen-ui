import { Calendar } from "@lorelum/lumen-ui/components/calendar";

export default function CalendarNavigation() {
  return (
    <Calendar
      mode="single"
      captionLayout="dropdown"
      startMonth={new Date(2020, 0)}
      endMonth={new Date(2030, 11)}
      footer="通过月份和年份选择器快速跳转"
    />
  );
}
