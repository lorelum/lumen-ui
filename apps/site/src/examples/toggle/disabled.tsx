import { Toggle } from "@lorelum/lumen-ui";

export default function Example() {
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex gap-3">
        <Toggle disabled>Disabled</Toggle>
        <Toggle disabled defaultPressed>
          Pressed
        </Toggle>
      </div>
      <Toggle.Group disabled defaultValue={["mine"]} aria-label="禁用的筛选">
        <Toggle value="mine">我的任务</Toggle>
        <Toggle value="all">全部任务</Toggle>
      </Toggle.Group>
    </div>
  );
}
