# Plan：展示正在执行的计划

Plan 默认显示一条紧凑计划摘要，执行中直接露出当前运行步骤；用户展开后才查看完整步骤。完成后摘要自然变成完成记录，不再显示 Card、进度条或由步骤数冒充的耗时百分比。步骤与实际状态由应用提供，计划可以随新信息更新；组件不选择下一步、不执行计划，也不替用户修改状态。

本方案覆盖组件 API、展示与编辑边界、文档和验证。Conversation 的有序 parts 负责计划在回复中的位置，计划更新仍落回同一个 part；Plan 不建立另一套消息流、调度器或计划数据库。

## 事实与问题

已核对的路径为 `apps/playground/src/features/agent/views/AgentPlan.tsx`，它直接组合 `packages/ui/src/pro/plan.tsx` 的 Card、Header、List 和 Step。三个步骤都写死为 completed，Header 固定传 `progress={100}`。该演示不能展示计划正在做什么、步骤改变或部分失败。

组件的 progress 本身是调用方传入的独立百分比，并没有从步骤数计算；但 `basic.tsx` 的三步配 33、`editable.tsx` 的单步配 0/100，把计划呈现成普通完成清单。`Plan.Step.title` 接受 ReactNode，editable 示例因此把 Textarea 放在步骤标题里，再用“本地完成”按钮把它标完成。这证明可以嵌入控件，没有表达真实的计划更新与执行边界。

`apps/site/content/docs/pro/plan.mdx` 也以 Card 和可编辑步骤开头，且把“可编辑步骤与执行”放成额外二级标题，未沿安装、用法、示例、参数的四段结构。需要重写用户路径，而非仅给旧 Card 缩小 padding。

## 正常阅读与变化

初次收到三项计划时，默认收起：

```text
▸ 整理发布说明 · 3 项等待
```

开始执行后，组件从明确标记 running 的步骤中取可读标题：

```text
▸ 整理发布说明 · 已完成 1/3 项
  正在：整理发布摘要
```

这只是用户提供状态的视图，不意味着完成三分之一的耗时或工作量。没有 running 项时不把首个 waiting 项推成“当前步骤”，不把 waiting 改名为“马上执行”。有两个或更多 running 项时，显示数组中第一项的标题和“另有 N 项进行中”；展开后逐项显示所有 running 状态，不掩盖并行执行。

用户展开后看到有序列表：每项有状态标记、标题和可选说明。完成项保持可读，当前运行项以主题语义色和 Spinner 提示，失败项显示失败状态及调用方提供的原因。步骤本身是静态内容，不伪装成 checkbox、按钮或可点击卡片。

全部步骤 completed 时，收起摘要变为“已完成 3 项”。组件不会因为完成而强行关掉用户已展开的列表。部分失败、取消与 running 可以共存，失败与取消计数始终保留；不能用一个绿色完成图标掩盖它们。

计划更新以新的 steps 数组反映，稳定 id 保留步骤身份。应用可以插入、删除、重排、改名或更新状态；组件不自行修正输入、不冻结已完成项，也不维护另一个旧版本。`updateNote` 可解释真实调整，例如“增加安装检查，已完成步骤保留”。它是调用方提供的公开说明，不是组件比较两个快照后生成的结论。

同一个计划的更新不重置 open、不抢焦点、不重挂载整个计划 part、不滚动页面。新计划若使用新的 part id，按一个新的组件实例处理。组件不加 sticky 计划栏，不把较早计划搬到最新正文旁边。

## 最小公开用法与类型

```tsx
import { Plan } from "@lorelum/lumen-ui/pro/plan";

<Plan
  title="整理发布说明"
  steps={[
    { id: "read", title: "读取发布记录", status: "completed" },
    { id: "write", title: "整理发布摘要", status: "running" },
    { id: "verify", title: "核对交付", status: "waiting" },
  ]}
/>;
```

只有一个可调用根 `Plan`。不保留 Header/List/Step/Actions 包装：默认信息层级由根保证，调用者不必为同一个展示合同拼接 Card 与 Progress。

```tsx
import type { Collapsible } from "@base-ui/react/collapsible";
import type { ReactNode } from "react";
import type { StatusState } from "../components/status";
import type { MaterialInput } from "../themes";

export interface PlanStepData {
  id: string;
  title: string;
  status: StatusState;
  description?: string;
}

export type PlanProps = Omit<Collapsible.Root.Props, "children"> & {
  title: string;
  steps: readonly PlanStepData[];
  updateNote?: string;
  actions?: ReactNode;
  material?: MaterialInput;
};
```

`status` 不另放在根：Plan 表达给定步骤快照，计数与当前项都由这份快照派生，不产生可与步骤矛盾的第二份“计划执行状态”。这是与 ToolCall 阶段的区别；ToolCall 的阶段状态是应用工作单元的独立事实。Plan 的“全部步骤完成”也不代表整轮 Agent 任务成功，更不能作为应用自动提交、发送或关闭会话的信号。

步骤 id 在计划内唯一，title 保持字符串，才能直接用于收起摘要与可访问名称。description 是短说明、失败原因或已确认结果，不自动从工具日志中提取。标题不接受 Textarea，避免把编辑草稿同时渲染在摘要与列表中。

open、defaultOpen、onOpenChange、disabled、ref、render、className、style 保留真实 Collapsible.Root 契约。defaultOpen 为 false，onOpenChange 保留事件详情与取消能力。disabled 只禁用计划展开，不取消执行，也不代替调用方禁用 actions。ref、render 与样式归属于根，不冒充触发器属性。

空 steps 显示标题和“暂无步骤”，没有展开按钮、完成图标或百分比；updateNote 与 actions 仍可显示。组件不凭空加一步“等待生成”。

## 摘要规则与责任

| 情况                                        | 摘要呈现                                          | 不推断的事项                         |
| ------------------------------------------- | ------------------------------------------------- | ------------------------------------ |
| 全部 waiting                                | N 项等待                                          | 不指定第一项为当前执行               |
| 存在 running                                | 已完成 X/N 项，并显示首个运行标题及其余运行项数量 | 不假定只能串行，不用数组索引推进执行 |
| 存在 failed                                 | 附加失败数量；展开查看 description                | 不自动重试，不把其他运行项取消       |
| 存在 cancelled                              | 附加取消数量；与失败、完成分开                    | 不把 cancelled 计入完成              |
| 非空且全部 completed                        | 已完成 N 项                                       | 不宣布整个 Agent 任务成功            |
| 没有 running，仍有 waiting                  | 显示完成计数和等待数量                            | 不显示虚构的当前项或剩余耗时         |
| 全部 cancelled，或 completed/cancelled 混合 | 明确显示已完成与取消数量                          | 不改成 100% 或全部完成               |

计数由纯函数一次遍历派生；公开状态枚举沿用 StatusState，不新增 paused、blocked、revision、approved 等没有业务事实来源的状态。需要说明停等原因时用步骤 description 或 updateNote，不能把 UI 文案当调度状态。

应用拥有步骤、计划更新与动作，Primitive 拥有唯一 open 状态，Plan 只派生展示摘要。Conversation 拥有滚动与阅读模式；用户展开/收起通过已有私有 reading-context 通告阅读意图，应用传入新步骤不会触发此通知。

## 编辑边界

默认 Plan 是只读的执行视图。需要调整时，应用在 actions 中放“调整计划”按钮，打开已有 Dialog，并用 Input/Textarea 编辑应用自己的草稿。保存后由应用一次替换 steps/updateNote，取消则丢弃该草稿；这两个操作均不自动把 waiting 变成 running 或 completed。

组件不提供 onStepsChange、可拖拽排序、状态编辑器或内置“执行计划”按钮。它无法判断 Agent 是否允许改动正在执行的步骤，也不应把一次文字编辑误表述为运行端接受了计划。真实应用需要服务确认时，actions 与表单的等待、错误都由应用持有；演示明确只修改本地快照。

文档编辑例子使用一个明确目标：调整尚未开始步骤的标题，并添加一项检查。原有完成/运行步骤保持不变，保存才更新显示并给 updateNote；取消不会改原计划。不演示后台接口、审查批准或持久化，不把“本地完成”当成编辑行为。

## 内核、材质与代码边界

默认没有 Card 表面，也没有 Progress 依赖。摘要是无独立表面的 disclosure 文字操作；步骤列表不铺玻璃胶囊。显式 material 只绘制根的一层表面，经共享 useSurfaceMaterial，关闭跟随光；文档只比较默认嵌入正文与中性 Panel 独立区域。

ToolCall 的 disclosure 已有两个确定消费者，抽到 `pro/shared/disclosure.tsx`：保留 Base UI 根/Trigger/Panel 结构、真实 render state、共享 useControlFocus/pointer 接线、控件运动变量及 reading-context 通知。data-slot 泛化为共享 disclosure，不包含工具名称或计划状态。不改 Conversation/Reasoning 文件，不迁移它们的行为，也不把 ToolCall 摘要或行数据放入共享层。

Plan 使用原生 ol/li 表达顺序，状态标记组合 Spinner 与主题语义色。状态语义来自 StatusState，默认没有 Badge 表面。列表可以整体展开/收起，不再给每一步套一层 Accordion；description 随列表一起显示。Panel 的退出过程由 Primitive 完成，不提前清空内容破坏折叠动画；减少动态效果保留状态与焦点。

计划本身只保留一个简短 live region，播报完成/失败数量与当前运行标题；不为每一步创建 status live region，不把 description 的流式变化逐字播报。并行 running 项不都标 aria-current，避免把多个并行项宣称成同一集合中唯一当前步骤。

| 文件                                        | 职责                                                   |
| ------------------------------------------- | ------------------------------------------------------ |
| `packages/ui/src/pro/plan.tsx`              | 公共 Plan 根、PlanProps/PlanStepData 类型出口          |
| `packages/ui/src/pro/plan/summary.ts`       | 步骤计数、当前项摘要与无矛盾的显示状态；不执行业务转换 |
| `packages/ui/src/pro/plan/view.tsx`         | 计划摘要、静态步骤列表、动作与单层材质；组件真实交互   |
| `packages/ui/src/pro/shared/disclosure.tsx` | 从 ToolCall 移动的已存在 disclosure 内核接线           |
| ToolCall group/item imports                 | 改指向共享 disclosure，行为、默认值与状态保持不变      |
| Plan MDX/examples/props 段                  | 新最小用法、状态推进、更新草稿、完成/失败、受控、材质  |
| AgentPlan / plan part / registry / index    | 由主线程统一接入，组件不另建 Demo 协议                 |

主线程的 `{id,type:'plan',title,steps:[{id,title,status}]}` 直接可用；需要示例说明时可选增加 `description` 和 `updateNote`，不要求改基础 part 结构。原 `Plan.Header/List/Step/Actions` 与 Props、progress/Card 依赖、旧 editable 假执行演示全部删除，不做兼容包装。

维护演练：增加一个验证步骤只更新应用 steps 与可选 updateNote，摘要自动反映数量而不调整耗时；改为两个步骤并行只改变两个实际 status，组件呈现两项运行，不增加调度分支。引入新编辑器仍在应用 actions/外部 Dialog 中，不修改 Plan 的展示模型。

## 文档能力与验证

| 读者需求                   | 参数或组合                              | 示例交付                                        |
| -------------------------- | --------------------------------------- | ----------------------------------------------- |
| 知道计划正在做什么         | title、steps                            | 默认三步、收起但当前项可读                      |
| 观察推进、失败、取消与结束 | status、description                     | 本地事件推进，包含并行与部分失败，不显示百分比  |
| 计划改变后继续阅读         | 稳定 id、updateNote                     | 保存草稿后新增检查，保留已完成项；取消无修改    |
| 按需查看步骤或外部控制     | open/defaultOpen/onOpenChange、disabled | 可操作的受控展开与禁用，事件仍由 Primitive 所有 |
| 嵌入正文或独立区域         | material                                | 默认无表面与中性 Panel，步骤不重复绘制          |
| 接入有序回复               | 现有 plan part                          | Agent 按 parts 原序呈现，无硬编码100%计划       |

文档恢复安装、用法、示例、参数四段，参数只列 Plan 与 PlanStepData。源码、预览和导出 Markdown 使用同一份 TSX。

实施最低验证：纯派生测试覆盖空步骤、全部完成、running+failed、waiting 无 running、取消与并行；静态渲染确认默认收起、当前项可见、默认无进度条或 Card、没有每项 live region、函数样式与受控展开；真实构建检查 npm 子路径、shadcn 闭包及删除旧 API 引用。ToolCall 原有测试必须在共享文件移动后仍通过。

本阶段不进行浏览器、截图或点击验收；不将静态渲染测试称作动画或焦点验收。交互授权后再检查更新时展开保持、键盘操作、窄屏长步骤标题和 Conversation 阅读位置。组件不为尚未观察到的超大计划预建虚拟列表、版本历史或持久状态。
