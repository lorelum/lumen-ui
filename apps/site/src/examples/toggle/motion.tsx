import { Toggle } from "@lorelum/lumen-ui";

export default function Example() {
  return (
    <div className="flex flex-wrap gap-3">
      <Toggle defaultPressed>按住查看透明玻璃</Toggle>
      <Toggle defaultPressed motionMaterial="balanced" motionColor="var(--chart-3)">
        按住查看雾面染色
      </Toggle>
    </div>
  );
}
