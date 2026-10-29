import { zhCN } from "@daypicker/react/locale";
import { Calendar } from "@lorelum/lumen-ui/components/calendar";

export default function CalendarLocale() {
  return <Calendar mode="single" locale={zhCN} weekStartsOn={1} showWeekNumber />;
}
