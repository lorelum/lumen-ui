import { DatePicker } from "@lorelum/lumen-ui/components/date-picker";
import { TZDate } from "@lorelum/lumen-ui/components/calendar";
import { zhCN } from "@daypicker/react/locale";

export default function Example() {
  return (
    <DatePicker
      label="上海日期"
      locale={zhCN}
      timeZone="Asia/Shanghai"
      format="yyyy/MM/dd"
      defaultValue={new TZDate(2026, 10, 12, "Asia/Shanghai")}
      calendarProps={{
        captionLayout: "dropdown",
        startMonth: new TZDate(2020, 0, 1, "Asia/Shanghai"),
        endMonth: new TZDate(2030, 11, 1, "Asia/Shanghai"),
      }}
      className="w-80 max-w-full"
    />
  );
}
