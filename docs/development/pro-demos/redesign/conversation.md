# Conversation：有序事件与阅读

Conversation 接收宿主已经取得的正文、Thinking、单次工具调用和上下文压缩事件。它组合 Message、Reasoning、ToolCall 与 Markdown，管理阅读和展示，不连接模型、不执行工具、不生成思考摘要。

## 输入与分层

`turns` 包含轮次、消息和有序 `parts`；每层使用稳定 ID。一次模型请求可以批量发出多个工具调用，每个调用仍有独立 ID、参数、状态与结果。批量发出不等于一次工具调用，也不要求宿主先编排有名字的执行阶段。

| part       | 输入                             | 默认呈现                               |
| ---------- | -------------------------------- | -------------------------------------- |
| text       | text、streaming                  | Markdown 正文                          |
| reasoning  | reasoning: ReasoningProps        | 原文或 summary 标题，复用 Reasoning    |
| tool       | call: ToolCallData               | 相邻调用自动聚合，复用 ToolCall        |
| compaction | status: running/completed/failed | 正在压缩、压缩完成或失败的轻量分隔标记 |
| custom     | content: ReactNode               | 按原位置渲染附件、确认等组合内容       |

`ConversationPart<Call>`、消息、轮次及根组件保留工具类型。`toolCallProps.getMetadata` 负责将宿主工具元数据映射为图标、分类、目标和计数依据；`renderDetails(call)` 直接获得完整类型化 payload，无需按 ID 回查列表。工具名不需要改写为人为的自然语言解释。组件不解析 Shell 文本猜测活动。

## 两种 Thinking 呈现

- `reasoningDisplay="visible"` 默认保留 Thinking。连续工具自动成组，Thinking、正文、custom 和压缩标记均切开分组。
- `reasoningDisplay="hidden"` 在渲染时跳过 Thinking，再合并因此相邻的工具。原始数据不删除，正文、custom 和压缩标记仍是边界。分组不跨消息或轮次。
- `toolDisplay="grouped"` 默认只显示自动摘要，展开后读单项；`individual` 直接展示单项行，详情仍按需展开。

聚合纯粹由有序输入派生，不另存分组状态。组 key 来自第一条工具 part 的 ID，追加与状态更新不重建整个组。宿主更新同一调用的原位置；Agent 决定再次调用时使用新 ID，保留失败记录；工具记录不提供人工重试入口。隐藏与显示 Thinking 是显式展示切换，改变分组后不保证保留旧分组的展开状态。

Thinking 以宿主提供的 `raw` 或 `summary` 区分内容形态，不按模型品牌判断。原文长短均可；summary 只有标题时不出现空展开按钮。状态、流入内容与用户展开意图相互独立，具体合同见 [Reasoning](reasoning.md)。

## 压缩与耗时

`Conversation.Compaction` 是轻量过程标记，数据入口的 compaction part 使用同一实现。运行中显示“正在压缩…”与 Shimmer，完成显示“上下文已压缩”，失败显示“上下文压缩失败”。组件不会自行压缩、删除历史或决定重试。显式隐藏 Thinking 不隐藏压缩事件。

单段思考耗时、单次工具耗时和整轮工作耗时不同。组件不把各段时间累加成工作耗时，宿主需要整轮说明时可以在自己的轮次组合中提供。未知耗时不填估算值。

## 阅读与更新

Conversation 维持唯一滚动 viewport，初次可选择 `initialScroll="end" | "preserve"`。用户上翻或主动展开旧记录后停止跟随；新进展由 updateKey 提示，回到最新后恢复跟随。使用 `instance.state.isAtBottom` 判断实际跟随锁，不能用包含 near-bottom 的派生值替代。

历史通过 history.state/onLoad 接入，应用拥有请求与分页，Conversation 保留插入前的阅读位置。失败不清空已有消息。Turn 的稳定 ID 是阅读锚点。Content 的 ref 指内容，viewportProps.ref 指滚动节点；不在外部再包 ScrollArea 产生双滚动。

工具和 Reasoning 复用共享 Disclosure 与 reading context。工具关闭首帧及退出动画期间保留详情；是否存在按 `open || transitionStatus !== undefined` 判断，不因首帧 open=false 提前卸载。

默认复制仅包含消息的 text 段，不混入 Thinking 或工具日志。actions 可替换，null 可关闭。整个消息流不设 aria-live，状态变化由局部提示负责。

## 文档与交付

| 用途               | 公开能力                            | 示例                     |
| ------------------ | ----------------------------------- | ------------------------ |
| 接入正常对话       | turns/messages/parts                | 最小正文与工具流程       |
| 同一数据的不同呈现 | reasoningDisplay、toolDisplay       | Thinking 显隐与工具聚合  |
| 阅读长任务         | ToolCall 自动摘要与类型化详情       | 百次调用，正文穿插       |
| 阅读压缩过程       | compaction、Conversation.Compaction | 本地运行到完成           |
| 追踪追加内容       | updateKey                           | 上翻阅读与回到最新       |
| 加载历史           | history、Turn                       | 加载、失败重试、前插保位 |
| 放入业务内容       | custom、children                    | 确认、来源、附件         |

文档采用安装、用法、示例、参数；真实 TSX 同时生成预览与 Markdown。组件、registry 运行依赖、包入口和 Demo 一起接通；Demo 是本地事件展示，不建立模型运行框架。

验证覆盖有序分组、Thinking 显隐、压缩分界、稳定 key、百次调用、类型化详情，以及类型/lint/构建/安装闭包。浏览器、截图和点击验收只在用户本轮明确要求后执行。
