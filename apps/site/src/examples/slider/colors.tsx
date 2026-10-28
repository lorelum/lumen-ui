import { Slider } from "@lorelum/lumen-ui/components/slider";
export default function SliderColors() {
  return (
    <div className="grid w-full max-w-xs gap-4">
      <Slider aria-label="Primary" color="primary" defaultValue={65} />
      <Slider aria-label="Danger" color="danger" defaultValue={80} />
      <Slider aria-label="自定义颜色" color="var(--chart-3)" defaultValue={45} />
    </div>
  );
}
