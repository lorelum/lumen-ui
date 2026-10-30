import { DatePicker } from "@lorelum/lumen-ui/components/date-picker";

export default function Example() {
  return (
    <div className="flex w-80 max-w-full flex-col gap-3">
      <DatePicker
        label="预约日期"
        minDate={new Date(2026, 10, 1)}
        maxDate={new Date(2026, 10, 30)}
        disabledDates={{ dayOfWeek: [0, 6] }}
        calendarProps={{ defaultMonth: new Date(2026, 10, 1) }}
      />
      <p className="text-sm text-muted-foreground">
        选择 2026 年 11 月的工作日。手动输入周末日期并离开输入框，可以查看错误。
      </p>
    </div>
  );
}
