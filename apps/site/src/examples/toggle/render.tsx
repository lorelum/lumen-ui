import { Toggle } from "@lorelum/lumen-ui";

export default function Example() {
  return (
    <Toggle
      render={(props, state) => <button {...props} title={state.pressed ? "取消收藏" : "收藏"} />}
    >
      收藏
    </Toggle>
  );
}
