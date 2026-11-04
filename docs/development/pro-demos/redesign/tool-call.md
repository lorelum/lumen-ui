# ToolCall：先读阶段，再查调用

ToolCall 的默认单位改为一个连续工具阶段：收起时只有紧凑摘要，展开阶段才出现调用清单，再展开某条才挂载其详细内容。一次回复有 50–100 次调用时，正常阅读者看到若干阶段摘要和穿插的正文，不需要经过 100 张工具卡片才能读到结论。独立单次展示保留为 `ToolCall.Item`，由调用者主动选择。

本文是重设计方案，交付范围为公开用法、交互、代码责任和验证约定；不实现工具运行、后端、消息协议或隐藏推理推断。采用仓库的组件开发与技术设计流程，后续实施以本文和 Conversation 的有序内容契约共同约束。

## 现状与问题依据

已核对的路径是 `model/scenarios.ts` 的 `DemoMessage.tool`，经 `views/AgentMessages.tsx` 固定放在 Markdown 正文之前，再交给 `AgentToolCall.tsx`，最后落到 `packages/ui/src/pro/tool-call.tsx` 的单项 Accordion。

- `DemoMessage` 只能携带一个 `tool`，不能表达正文、公开过程说明与多段工具交替出现。调整卡片间距无法修复这个数据边界。
- `ToolCallRoot` 只有一个固定 value 为 `details` 的 Accordion.Item；每次调用各建一个根。它没有阶段摘要、调用计数或并行概览。
- Accordion 默认有 Panel 材质，Trigger 使用 `px-4 py-4`。直接把 100 个现有 ToolCall 排在一起，即使全部关闭也会成为长卡片清单；`variant="plain"` 只去表面，仍没有阶段层级。
- `ToolCall.Input` / `Output` 都默认 `language="json"`，而底层 CodeBlock 默认是 `text`。现有调用示例还主动 JSON.stringify 文件和检索结果，使工具内容看起来被限定成 JSON。
- 文档的 basic 示例 `defaultOpen`，优先展示输入输出；Agent 例子只有一次读取或一次失败搜索。它们不能证明高频调用时的阅读路径。
- `components/collapsible.tsx` 不存在；已安装的 `@base-ui/react/collapsible` 提供受控/非受控 open、Trigger、Panel、keepMounted。不能在计划里把不存在的 Lumen Collapsible 当作现成组件。

用户参考图提供了明确的产品方向：正文之间保留低权重工具摘要，按需展开 Shell、文件修改与公开过程说明，子 Agent 也先给摘要。借鉴的是阅读层级，不复制截图里的私有运行内容、品牌或固定布局。

## 读者会经历什么

### 50–100 次调用的正常路径

例如一次回复含四个工具阶段，累计 80 次调用。默认呈现类似：

```text
我先检查现有实现与测试约定。
▸ 检查实现与依赖 · 26 次调用 · 已完成
公开过程说明（由独立 Reasoning 组件呈现）
▸ 调整组件与示例 · 38 次调用 · 已完成
实现已调整，接下来核对安装入口。
▸ 核对安装与文档 · 16 次调用 · 运行中 2 · 失败 1
```

这不是组件根据工具名自动写出的自然语言。阶段标题和可选活动说明由应用提供；调用总数、各状态数量由组件根据同一份 `calls` 派生。未知总量不显示百分比，也不把“已收到 16 次调用”说成“16 次已全部计划完”。

阶段行是透明、低权重的正文附属信息，不铺卡片、不对整行施加流光。默认标题尽量一行，窄屏允许必要换行；失败与取消计数不能被长标题挤掉。运行状态沿用 StatusState 与现有 Spinner，普通状态采用无表面的图标。完成后停止动画，更新文本，不自动展开或关闭，也不重新排序。

### 用户展开阶段

点击阶段摘要后，原位显示按应用数组顺序排列的紧凑调用行：左侧工具图标、可读动作标题、可选执行者和短结果，展开箭头在最右侧。状态另行显示，不替换工具身份。完整工具内部名称可以放详情，不能让 `functions.exec` 之类协议标识成为唯一可读标题。

```text
▾ 核对安装与文档 · 16 次调用 · 运行中 2 · 失败 1
  ✓ 读取 registry 清单                         找到 12 项依赖
  ◌ 检查包导入                  Agent：安装检查
  ! 执行文档构建                              缺少示例引用
  ✓ 检查 TSX 类型
```

调用行默认没有输入输出卡片。应用未提供详情时，该行是静态内容，不出现假的展开箭头。提供详情时，调用行才成为按钮；展开只挂载这一条的内容，可以同时打开两条比较，其他调用保持紧凑。

阶段列表沿对话的主滚动区域增长，不默认建立一个嵌套滚动框。50–100 个轻量行先直接渲染；大型 CodeBlock、图片、Diff 等仅在单次详情打开时挂载。是否需要虚拟化由真实列表测量决定，不为 100 条摘要先引入虚拟列表和焦点管理成本。

### 运行结束、失败与取消

- 阶段 `status` 是应用对本段工作的判断；调用状态是各项事实。阶段完成不抹去失败调用，收起时仍显示失败数量。阶段 `completed` 表示本段执行结束，不代替应用判断整个任务成功。
- 一条失败且另两条运行时，摘要同时显示“运行中 2”和“失败 1”；不能因为有运行项就覆盖失败线索。阶段整体状态不从其中某个状态优先级猜出来。
- 失败行的 `summary` 给出短原因，详情保留已有输入和部分输出。重试入口由应用放入详情；重试创建新的调用 id，旧失败项留在原处，不把历史覆盖成成功。
- 用户点击取消后，应用可在阶段动作区显示“正在停止”；只有实际收到取消结果才把相关 `status` 改为 `cancelled`。组件不发请求、不设定取消超时、不把 `running` 乐观改成取消。
- 状态变化不强制展开、不移动焦点、不滚动页面。用户正在看某个失败详情时，后续调用到达不能将它收起。
- 阶段暂时没有调用时显示标题及阶段状态，不给空列表展开按钮。待第一条记录到达后出现正常展开入口。

## 公开 API 与最小用法

根组件是阶段，只有一个可选点式独立部件 `ToolCall.Item`。阶段内部自行组合默认摘要和清单，调用者不用为每条记录编排 Trigger/Content。

```tsx
import { ToolCall } from "@lorelum/lumen-ui/pro/tool-call";

<ToolCall
  title="检查实现与依赖"
  status="completed"
  calls={[
    { id: "read-source", title: "读取组件实现", status: "completed" },
    { id: "check-types", title: "检查类型", status: "completed", summary: "无类型错误" },
  ]}
/>;
```

这是完整默认路径：阶段默认收起，两条调用即使没有详情也有检查价值。不能把默认例子换回单次卡片或打开的 JSON 输入输出。

关键类型如下。示意省略 React import 和组件实现，Primitive 属性沿已安装版本导出，不手抄事件类型：

```tsx
import type { Collapsible } from "@base-ui/react/collapsible";
import type { ReactNode } from "react";
import type { StatusState } from "../components/status";
import type { MaterialInput } from "../themes";

export interface ToolCallData {
  id: string;
  title: string;
  icon?: ReactNode;
  status: StatusState;
  summary?: string;
  actor?: string;
  // 有 renderDetails 时默认可展开；显式 false 表示这一条没有详情。
  hasDetails?: boolean;
}

type DisclosureProps = Omit<Collapsible.Root.Props, "children">;

export type ToolCallProps = DisclosureProps & {
  title: string;
  icon?: ReactNode;
  status: StatusState;
  calls: readonly ToolCallData[];
  activity?: string;
  actions?: ReactNode;
  renderDetails?: (call: ToolCallData) => ReactNode;
  material?: MaterialInput;
};

export type ToolCallItemProps = DisclosureProps & {
  call: ToolCallData;
  children?: ReactNode;
  actions?: ReactNode;
};
```

`open/defaultOpen/onOpenChange`、`disabled`、DOM ref、`className/style/render` 继承实际 Collapsible.Root 契约，作用于阶段或独立 Item 的根。`onOpenChange` 保留 Primitive 的事件详情。它们不控制工具执行。`defaultOpen` 默认 false。`disabled` 只关闭展开交互，不把运行状态变成不可用；恢复交互后原有展开值仍由 Primitive 处理。摘要触发器沿用内建可访问名称，不开放一份假装作用于 Trigger 的根 ref。

`id` 是组内唯一且稳定的调用标识，用作 React key；组件不生成业务 id。`summary` 是调用方已准备好的短结果，不从输出截取，不做摘要请求。`actor` 是公开执行者标签，允许“Agent：安装检查”；没有值就不画占位。`hasDetails=false` 优先禁止详情入口；未提供 `renderDetails` 时所有调用均无详情，不能因为 `hasDetails=true` 生成空按钮。

`activity` 用于运行中的明确短说明，例如“正在等待两项并行检查”；未传时只展示状态统计，不推断下一步。`actions` 放阶段取消等现有 Button，位于摘要按钮旁边，不嵌在触发器内。调用级重试通常放详情，独立 Item 也可用自己的 actions 槽。工具统计和详情可分别变化，不要求把业务 payload 塞进通用数据类型。

### 详情保留真实类型

```tsx
<ToolCall
  title="验证修改"
  status="running"
  calls={calls}
  renderDetails={(call) => {
    const detail = detailsById.get(call.id);
    if (detail?.kind === "shell") {
      return <CodeBlock filename="Shell" language="bash" code={detail.text} />;
    }
    if (detail?.kind === "message") return <p>{detail.text}</p>;
    return <p>此调用没有可展示的详细内容。</p>;
  }}
/>
```

`detailsById` 是应用持有的演示数据，不是新的公共协议或工具内容 registry。真实例子应给出完整 import、数据与分支。文件改动可组合成熟 Diff 组件，结果列表可用列表、Sources 或 Table，截图可用 Image，JSON 确实是结果类型时才明确使用 `language="json"`。不内置按照工具名称猜渲染器的路由，也不新增 Input/Output 同义包装。

可选的单次使用：

```tsx
<ToolCall.Item call={{ id: "build", title: "执行构建", status: "failed", summary: "缺少示例引用" }}>
  <CodeBlock filename="构建输出" language="text" code={buildLog} />
  <Button size="sm" variant="flat" color="default" onClick={retryBuild}>
    重试构建
  </Button>
</ToolCall.Item>
```

单项也是紧凑行，缺省关闭，不自动恢复旧 Accordion 卡片。其 children 即详情；没有 children 时是静态行。

## 状态、分组与时序的唯一所有者

| 事项                                               | 所有者                        | 明确规则                                                                                            |
| -------------------------------------------------- | ----------------------------- | --------------------------------------------------------------------------------------------------- |
| 调用 id、status、输入输出、失败原因、子 Agent 信息 | 应用/宿主                     | ToolCall 不运行、不猜测、不持久化                                                                   |
| 阶段 id、标题、status、调用归属与顺序              | 应用的有序内容模型            | 根只接收一个连续阶段；不扫描 children、不按时间间隔合并                                             |
| 已接收调用总数与各状态数量                         | ToolCall 的纯派生统计         | 从 calls 一次遍历得出，不另设 count 状态，不计未知后续调用                                          |
| 阶段展开                                           | 阶段 Collapsible.Root         | 默认关闭；可受控，状态更新不改变展开值                                                              |
| 每条详情展开                                       | 对应 Item 的 Collapsible.Root | 默认关闭，多项可同时开；稳定 key 隔离彼此                                                           |
| 滚动、底部跟随与消息锚点                           | Conversation                  | ToolCall 不调用 scrollIntoView、不建立滚动订阅；用户开合前通过私有可选 reading-context 通告阅读意图 |
| 详情选择与动作                                     | 应用 renderDetails/actions    | 可放文本、代码、Diff 等；组件不提供万能 JSON schema                                                 |

分组边界在应用首次接收可见事件时确定。连续工具开始事件可以属于一个阶段；出现正文或公开 Reasoning 段后，后续新工具开始事件进入新的阶段。更新已存在调用的状态仍留在原阶段，不能为了“最近完成”把它移动到正文之后。并行任务按首次出现的顺序固定排列，完成先后只改状态。

阶段是否接收新调用与执行是否结束是两件事：正文出现可以封闭本段的成员集合，但里面的两个并行调用仍可继续 running。封闭信息属于应用分组逻辑，不另加 ToolCall 的 `sealed` 状态。应用收到阶段终态后更新 `status`，组件不靠数组中的最后一项宣布完成。

子 Agent 派发是可读的一条调用，actor/summary 可展示任务名和公开结果；其内部调用不自动展开成递归树，也不计入父阶段总数。需要检查子任务时，应用在详情或 actions 中提供明确入口，打开已有检查面板或显示它自己的阶段。父调用终态依实际宿主事件决定，不能从子行统计推断。组件支持线索而不实现 Agent 调度器。

推荐的应用数据是 Conversation 有序 parts 中的一种 `tool-group`，ToolCall 只接收该 part 内的数据。不要在 ToolCall 再定义第二套 message/turn/part 协议。公开 Reasoning 是兄弟内容段，来自明确可公开内容；不能塞进工具输出，也不能推断隐藏 CoT。

## 行为内核、布局与挂载

选择已安装 Base UI Collapsible 作为阶段与单项 disclosure 内核。现有 Lumen Accordion 的固定标题、间距、分隔线和独立表面适合文档折叠，不适合这里的紧凑事件行；为 ToolCall 改 Accordion 的全局默认会影响不相关调用者。直接组合已经安装的行为内核属于局部适配，不另外实现键盘、ARIA 或焦点状态。

- 触发器直接使用 Base UI Trigger，接共享 useControlFocus 的 button 策略与动作光标标记。它是没有独立表面的文字操作，不组合 clear Button 的材质，不复制焦点状态或 document 监听器。工具图标位于左侧，标题与短结果居中，箭头在右侧；不能在左侧同时放箭头与状态图标形成目录树。标题、状态与箭头是非交互子内容，actions 为兄弟。
- 阶段与 Item 都默认无独立面板材质、阴影和整圈边缘；详情内容使用其自身真实组件表面。阶段根显式 `material` 才经 `useSurfaceMaterial` 绘制一层，关闭跟随光，不能给每一行重复铺表面。推荐仅示例一项中性 Panel，用于独立检查区域，不做全材质陈列。
- 根列表 Panel 使用 `keepMounted` 保存各 Item 的 Primitive 展开状态；关闭后列表必须不可聚焦、不可被读屏访问。100 个轻量行可以保留 DOM。单项详情 Panel 默认不保留内容挂载，只有阶段与本项同时打开时才渲染详情组件；关闭过渡期间保留内容，到内核完成退出后释放；不预先执行全部 `renderDetails`。
- group 从 Primitive 的真实 render state 读取 open，并把可见性作为私有属性传给其 Item；不维护第二份 open，也不通过 effect 同步。独立 Item 不需要阶段上下文。`renderDetails` 只在详情实际可见时调用，调用方不应在这个渲染回调发请求或修改状态。
- 关闭阶段不重置子项 open；再次打开恢复这些详情。隐藏阶段时卸载详情内容，不要求保留详情内部表单草稿；需要持久数据的应用自行持有。关闭动作发生于摘要按钮，不能遗留焦点在隐藏内容中；受控外部关闭且焦点位于内部时使用内核焦点能力或回到阶段触发器，不增加全局焦点服务。
- Panel 动画使用现有主题控件时序，避免对每次日志 token 增长做高度过渡；减少动态效果时关闭运动。状态图标不能只靠颜色表达失败或运行。
- 阶段可提供一个简短 `aria-live="polite"` 状态摘要；列表内私有状态图标复用 Spinner、StatusState 与主题语义色，使用 `role="img"` 与明确 `aria-label`，不经过 Badge 表面，也不创建单项 live region。活动日志不逐 token 播报，阶段展开按钮的名称包含标题和必要计数。

这里的额外代码只拥有阶段摘要、两级密度和内容挂载策略。普通 Accordion 卡片堆叠虽然实现最少，但没有解决阅读规模；一个万能时间线/工具 schema 则侵入 Conversation 和业务数据，因此都不采用。

## 文件责任、迁移与删除

| 文件/区域                                                    | 设计后的职责与修改                                                                                   |
| ------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------- |
| `packages/ui/src/pro/tool-call.tsx`                          | 可调用根与 `Object.assign(Root, { Item })` 的公共出口、类型出口                                      |
| `packages/ui/src/pro/tool-call/group.tsx`                    | 阶段摘要、统计消费、列表、阶段展开与 material 接线                                                   |
| `packages/ui/src/pro/tool-call/item.tsx`                     | 单次紧凑行、执行者与短结果、可选详情、Primitive 展开                                                 |
| `packages/ui/src/pro/tool-call/disclosure.tsx`               | Primitive 根渲染、无表面 Trigger、共享焦点与阅读意图通知；不管理执行状态                             |
| `packages/ui/src/pro/tool-call/indicator.tsx`                | 无表面的状态图标，复用 Spinner、StatusState 与主题语义色                                             |
| `packages/ui/src/pro/tool-call/summary.ts`                   | 纯状态计数与默认摘要数据；不读取 React children 或输出 payload                                       |
| `apps/playground/src/features/agent/model/scenarios.ts`      | 配合 Conversation 的有序 parts；短 fixture 显示串并行与跨正文更新                                    |
| `apps/playground/src/features/agent/views/AgentToolCall.tsx` | 改为接收一段 calls，提供具体详情和动作；不保存运行副本                                               |
| `AgentMessages.tsx` 及调用重试的 view-model                  | 随 Conversation 接入按序渲染，按稳定调用 id 重试，而非只有 messageId                                 |
| site ToolCall MDX、examples 与 props.ts                      | 逐项替换旧卡片用法；安装、用法、示例、参数四段保持同源代码                                           |
| `scripts/registry/items/pro.ts` 及构建产物规则               | 安装包含新子目录与已有 Button/Status/主题共享依赖，删除仅为旧包装存在的 Accordion/CodeBlock 必选依赖 |

类型可和相应职责同文件，不为了目录完整增加空 context/hooks/model。group 调用 item，item 不回读应用模型；summary 是两者可消费的纯统计，没有业务 lifecycle。

迁移直接替换 ToolCall 的单次根语义。删除旧 `ToolCall.Trigger/Content/Input/Output` 值与对应 Props，删除内部固定 `details` 的 Accordion 映射；不保留平铺值、兼容别名或双套文档。原来单次根的调用者改用 `ToolCall.Item`；正常 Agent 路径改用阶段根。全仓引用扫描和包导入检查必须涵盖文档参数与 registry，不仅检查 TSX。

现有 DemoMessage.tool 的移除与有序 parts 迁移由 Conversation 方案统一落地；ToolCall 不能同时保留一个私有 `tools[]` 时间线来绕过该迁移。演示层 fixtures 可含类型明确的 Shell 文本/文件结果/公开摘要；它们不能导出为 UI 包协议。

## 文档能力覆盖

| 读者需求           | 参数/组合                               | 示例                                        | 必须解释的行为                                 |
| ------------------ | --------------------------------------- | ------------------------------------------- | ---------------------------------------------- |
| 高调用量下先读结论 | title/status/calls                      | 默认用法 3 条摘要；另一个 80 条压力 fixture | 默认阶段收起，没有逐次大卡片                   |
| 并行进行且局部失败 | 每项 status、summary；阶段 status       | 并行状态演示，可推进明确事件                | 状态统计同时存在，不按完成顺序移动             |
| 查看真正的工具结果 | renderDetails、hasDetails               | Shell 文本和结构化列表                      | 逐条展开，不统一 JSON，不预挂载大输出          |
| 独立展示一个调用   | ToolCall.Item、children                 | 一次构建输出                                | 是可选路径，同样默认紧凑                       |
| 控制阶段展开       | open/defaultOpen/onOpenChange、disabled | 外部按钮控制，同一份 open                   | 展开不执行工具；事件详情沿内核；禁用只阻止交互 |
| 失败、重试、取消   | summary、actions、详情 Button           | 本地事件演示，失败记录保留                  | 不自动重试，取消请求不等于取消结果             |
| 子 Agent 线索      | actor、summary、详情                    | 一条公开子任务摘要                          | 不递归推断内部日志，父子计数不重复             |
| 正文与公开过程交错 | 作为 Conversation 的 tool-group         | Agent 实装场景，组件页链接过去              | 不跨正文合并，状态更新回原位置                 |
| 独立区域的表面     | material                                | 默认透明与中性 Panel                        | 单一容器表面；不修每条调用的材质               |
| 键盘和辅助技术     | Primitive、Button、Status               | 参数解释及必要行为检查                      | Enter/Space 展开、稳定焦点、无日志播报风暴     |

参数区分别列 `ToolCall`、`ToolCall.Item`，并单列 `ToolCallData` 数据字段说明。props.ts 必须包含继承的常用 open/defaultOpen/onOpenChange/disabled/ref 与根样式归属，不把重要行为藏在“其他属性”。基础示例无需 runtime、计时器或输出 JSON；变化示例用少量本地事件，不预建模拟后端。

## 最小验证与实施边界

设计交付只核对引用、类型依据和方案一致性；浏览器、点击与截图验收不在本阶段授权内，也不把未做的实际外观检查写成通过。

实施阶段的最低可观察结果：

1. 80 次调用拆为四个真实连续阶段，缺省只见四个摘要；展开一段才见它的调用行。正文和公开 Reasoning 保持原序；较早阶段的运行项完成时只更新原行。
2. 同组 running/failed/cancelled/completed 混合时计数准确，组终态由 prop 决定；新增或更新调用不改变已打开项，不改变排序。
3. 未提供详情时没有空展开入口；只展开一条时只有它的重型详情挂载。关闭组保留各项 open，再开组恢复；关闭单项释放对应详情。
4. 重试生成新记录，失败仍可检查；取消待确认时不伪造 cancelled；数据为空、只有一条、100 条都可读。
5. 类型检查和聚焦的行为测试覆盖上述状态/挂载合同；构建 npm 子路径和 shadcn 安装闭包，读取导出 Markdown 确认示例源码完整。安装调用不依赖 site/playground 或 workspace 私有 alias。
6. 审查实际模块与引用，确认旧部件/参数/示例已删，组件不含消息分段、业务请求、输出序列化、自动滚动或运行状态镜像。不能以源码字符串快照代替行为测试。

当用户明确授权真实交互验收时，再验证窄屏长标题、主题前景、键盘展开与受控关闭、主滚动稳定及减少动态效果；在此之前明确保留未验状态。不要为了这一阶段设计另开浏览器。

维护演练：新增图片输出只改应用详情分支并组合 Image，不改 ToolCall 状态或统计；新增正文插入只改 Conversation 的 parts 组织，原调用继续靠稳定 id 更新。若任一变化迫使 ToolCall 解析工具协议或重排会话，说明实现越过了本方案边界。

私有阅读接线位于 `packages/ui/src/pro/shared/reading-context.tsx`：ConversationReadingContext 只提供 `beginReading()`，useConversationReading 在没有 Provider 时返回稳定 no-op。ToolCall 在未取消的 Primitive trigger-press 开合通知；Conversation 决定暂停跟随，不向 ToolCall 暴露 DOM 或滚动目标。
