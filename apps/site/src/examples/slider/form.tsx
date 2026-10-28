import { useState } from "react";
import { Form } from "@lorelum/lumen-ui/components/form";
import { Field } from "@lorelum/lumen-ui/components/field";
import { Slider } from "@lorelum/lumen-ui/components/slider";
import { Button } from "@lorelum/lumen-ui/components/button";
export default function SliderForm() {
  const [saved, setSaved] = useState<number | null>(null);
  return (
    <Form<{ volume: number }>
      className="w-full max-w-xs"
      onFormSubmit={(values) => setSaved(values.volume)}
    >
      <Field
        name="volume"
        validate={(value) => (Number(value) > 80 ? "共享空间请将音量控制在 80 以下。" : null)}
      >
        <Field.Label>播放音量</Field.Label>
        <Slider defaultValue={50}>
          <Slider.Value />
          <Slider.Control />
        </Slider>
        <Field.Description>保存前可用方向键微调。</Field.Description>
        <Field.Error />
      </Field>
      <Button type="submit">保存设置</Button>
      {saved !== null && (
        <p role="status" className="text-sm text-muted-foreground">
          已保存音量：{saved}
        </p>
      )}
    </Form>
  );
}
