import { useState } from "react";
import { DatePicker } from "@lorelum/lumen-ui/components/date-picker";
import { Form } from "@lorelum/lumen-ui/components/form";
import { Button } from "@lorelum/lumen-ui/components/button";

export default function Example() {
  const [saved, setSaved] = useState("");
  return (
    <Form<{ appointment: string }>
      className="w-80 max-w-full gap-4"
      onFormSubmit={(values) => setSaved(values.appointment)}
    >
      <DatePicker name="appointment" label="预约日期" required />
      <Button type="submit" size="sm" className="self-start">
        提交预约
      </Button>
      <output aria-live="polite" className="text-sm text-muted-foreground">
        {saved ? `已提交：${saved}` : "填写日期后提交。"}
      </output>
    </Form>
  );
}
