import { DatePicker } from "@lorelum/lumen-ui/components/date-picker";

export default function Example() {
  return (
    <div className="flex w-80 max-w-full flex-col gap-5">
      <DatePicker label="Small / Flat" inputProps={{ size: "sm", variant: "flat" }} />
      <DatePicker
        label="Clear"
        inputProps={{ material: "clear" }}
        popupProps={{ material: "balanced" }}
      />
    </div>
  );
}
