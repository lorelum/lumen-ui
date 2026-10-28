import { useState } from "react";
import { Slider } from "@lorelum/lumen-ui/components/slider";
export default function SliderControlled() {
  const [value, setValue] = useState(50);
  const [committed, setCommitted] = useState(50);
  return (
    <div className="grid w-full max-w-xs gap-3">
      <Slider
        aria-label="预览音量"
        value={value}
        onValueChange={setValue}
        onValueCommitted={setCommitted}
      >
        <Slider.Value />
        <Slider.Control />
      </Slider>
      <p className="text-sm text-muted-foreground">已确认音量：{committed}</p>
    </div>
  );
}
