import { Toggle } from "@lorelum/lumen-ui";

export default function Example() {
  return (
    <Toggle.Group
      orientation="vertical"
      loopFocus={false}
      defaultValue={["day"]}
      aria-label="统计周期"
    >
      <Toggle value="day">按日</Toggle>
      <Toggle value="week">按周</Toggle>
      <Toggle value="month">按月</Toggle>
    </Toggle.Group>
  );
}
