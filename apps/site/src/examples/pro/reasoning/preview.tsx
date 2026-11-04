import { Reasoning } from "@lorelum/lumen-ui/pro/reasoning";

const text =
  "先核对同一个任务标识是否传到导航与页头。\n\n接着阅读消息滚动容器，检查用户上翻后是否停止跟随，以及较早记录插入时是否仍停留在原来的阅读位置。\n\n最后依据实际检查结果整理结论。";
export default function ReasoningPreview() {
  return (
    <Reasoning
      type="raw"
      text={text}
      preview="text"
      status="streaming"
      className="w-full min-w-0 max-w-xl"
    />
  );
}
