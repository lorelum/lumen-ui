import { Reasoning } from "@lorelum/lumen-ui/pro/reasoning";

const text =
  "先检查导航与页头如何读取当前任务。两处应该来自同一个任务标识，再沿消息列表核对历史加载的滚动位置。";
export default function ReasoningBasic() {
  return (
    <Reasoning type="raw" text={text} status="streaming" className="w-full min-w-0 max-w-xl" />
  );
}
