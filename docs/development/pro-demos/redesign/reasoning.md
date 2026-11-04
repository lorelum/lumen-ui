# Reasoning：公开过程摘要

Reasoning 是独立 Pro 组件，展示宿主已经提供的过程说明或公开摘要。默认是一行可展开的标题与真实状态，展开后显示内容。它是 Conversation 完整任务流的运行依赖，也能独立用于任务详情。它不生成、推断或补写模型内部推理，不把工具日志合成为“思考过程”。

## 现状与目标

`apps/site/content/docs/roadmap.mdx` 把 Reasoning 列为待开发；`packages/ui/src/pro/` 没有对应实现。已有 Base UI Collapsible、Spinner、Markdown，以及 ToolCall 的轻量过程折叠能力足以承担键盘、状态和内容。直接在 AgentMessages 写折叠结构会把公开能力留在业务页，其他消费者还需重复组合，因此新增独立 Reasoning。

正常使用只需传标题、状态与 children：

```tsx
<Reasoning title="核对导航与阅读行为" status="running">
  <Markdown streaming>{publicSummary}</Markdown>
</Reasoning>
```

用户看到“核对导航与阅读行为 · 运行中”，点击或键盘展开阅读公开内容。内容继续到达时原位更新；完成后只把状态改为“已完成”，不突然收起内容，也不改变键盘焦点。没有来源提供的公开摘要时，调用方不渲染 Reasoning；正文仍可以直接说明正在执行的任务。

## API 与状态

```ts
type ReasoningProps = Omit<DisclosureProps, "title"> & {
  title: string;
  children?: React.ReactNode;
  status: StatusState;
  open?: boolean;
  defaultOpen?: boolean; // false
  onOpenChange?: (open: boolean, details: ReasoningChangeDetails) => void;
  durationMs?: number;
};
```

`ReasoningChangeDetails` 直接从已安装 Base UI Collapsible 的 onOpenChange 回调第二参数提取，不创造一个仅有 reason 字符串的替代事件。open/defaultOpen 遵循受控/非受控互斥使用；展开状态由现有 Primitive 持有，Reasoning 直接透传 open/defaultOpen，不在 effect 中维护第二份 open。

status 沿用 StatusState 的 waiting/running/completed/failed/cancelled，不再增加一套 thinking/done 枚举。状态只负责真实状态图标和文字，不能改变用户的展开选择。durationMs 是来源提供的非负有限耗时；省略时不显示耗时，零是有效数值。组件不启动计时器推断耗时、进度或完成；实际时间可由宿主流式更新。

children 接受 ReactNode，Markdown 是公开组合而非 Reasoning 的硬依赖。Conversation 的 reasoning 段在默认 renderer 中负责组合 Markdown；独立用户可以放普通文字或其他非交互的摘要内容。Root 已提供完整触发器与内容，不要求用户手写 Trigger/Content 才能使用；本阶段不为它新增没有独立用途的平铺部件或额外 variant/color/size。

## 交互与表面

默认收起有两个目的：长任务中公开摘要不会挤占正文，用户可在相关判断位置主动回看。运行中也不自动展开；完成后也不自动关闭。用户主动打开过的摘要持续可读，追加内容不得重挂载节点。

复用共享 Disclosure（Base UI Collapsible）的触发器、aria-expanded、面板关联与键盘行为。触发器显示展开图标、title、无表面的状态图标/文字和可选耗时；所有内容共享一个可点击区域，里面没有嵌套按钮。根为轻量无表面的排版，复用 ToolCall/Plan 同一套无表面过程行，不添加独立玻璃卡片。文字与状态复用主题语义色，不能在文档示例中修改字号、颜色或圆角兜底。

状态更新不自动聚焦，也不把整个摘要设为 live region。状态表达使用 Spinner 与状态图标，限制为真实状态变化，不逐 token 播报 children。运行中的动画服从减少动态效果；没有动画时状态文字仍完整。

在 Conversation 内，用户展开或收起会先通知私有阅读意图，从而避免底部跟随抢走位置。`pro/shared/reading-context.tsx` 由 ToolCall 实施任务创建并共享；Reasoning 只调用 `useConversationReading().beginReading()`。只有真实用户开合事件触发通知；外部受控 open 更新不视为用户回看。通知不传 DOM、滚动目标或业务状态；没有 provider 时为稳定 no-op。

## 依赖与实现

运行依赖是共享 Disclosure、Spinner、状态图标和私有 reading context；Markdown 由调用方组合。Reasoning 不导入 Conversation、ToolCall 或消息协议。

实现放 `packages/ui/src/pro/reasoning.tsx`，单文件拥有一个完整职责即可。Conversation 导入 Reasoning 处理其默认 reasoning 段；Demo 不再实现一套公开摘要折叠。公开导出、子路径构建、registry、roadmap 由集成任务同步，不把源码文件存在当成组件交付完成。

维护演练：调整公开摘要措辞只更新宿主数据；改变默认展开策略需修改 Reasoning 与相应文档/测试；更换 SDK 只影响应用到 Conversation 展示类型的映射，不影响本组件。Conversation 的滚动策略变化只改 provider，不需要 Reasoning 学会滚动。

## 文档覆盖

沿用安装、用法、示例、参数四段结构。

| 需求                   | 示例                                      | 必须说明                                                             |
| ---------------------- | ----------------------------------------- | -------------------------------------------------------------------- |
| 阅读一段公开摘要       | 最小用法，真实摘要文本                    | 默认收起，来源提供内容，不生成内部推理                               |
| 在生成中阅读并等待完成 | 流式内容                                  | 内容更新与完成不会收起；运行状态不等于自动展开                       |
| 由页面控制展开         | 受控展开                                  | open/onOpenChange 对应同一状态，默认值仅初始化                       |
| 表达真实结果与耗时     | 状态和耗时                                | waiting/running/completed/failed/cancelled；省略未知耗时，不伪造计时 |
| 在长任务中回看         | Conversation 页完整组合，链接而不重复大例 | 展开旧摘要不被跟随拉走，摘要仍在原发生位置                           |

参数独立列 title、status、open、defaultOpen、onOpenChange、durationMs、children 与常用 DOM/ref。示例只采用可观察的本地状态变化，不做虚假联网操作。MDX 预览、展开源码和 Markdown 输出来自同一份 TSX。

## 验收与边界

本文件定义设计，实施时核对安装版本的 Primitive 类型并执行相应静态检查。浏览器、截图和点击验收仅按用户本次明确授权执行。

行为要求是：默认收起；可用键盘开合；非受控与受控均能更新；由 running 改 completed/failed/cancelled 不改变 open；children 追加不重挂载；durationMs=0 正确显示，未知值不显示；在 Conversation 内用户回看不被拉回底部，独立使用不要求 provider。已有公开摘要与正文在失败或停止后仍可阅读。

不添加倒计时、自动收起延迟、字符计数伪进度、内置模型连接或自动摘要生成。没有这些机制也应完整完成公开摘要的正常阅读路径。
