# ToolCall：从真实调用生成摘要

ToolCall 接收真实工具名、输入、状态和结果。默认摘要通过纯代码按宿主提供的分类与集成信息聚合，不要求人工填写阶段标题，也不调用 AI 写概述。收起时读摘要，展开组后看轻量调用行，再展开某条查看该工具真实类型的结果。

一批模型响应可以产生多个独立工具调用，每条保持自己的 id、参数、执行状态和结果。组件不把批量返回误解成一个 Shell 执行的复合活动，不解析 Shell 命令推测它读了哪些文件，也不建立 batch 执行框架。

## 替换的问题与保持的边界

被替换的接口要求根提供 title/status，每条提供 title/summary。示例里的“检查实现与依赖”“核对安装闭包”等概述并不是原始工具数据。它使宿主不得不预先写好一份描述，组件实际只剩展示这些描述，未解决用户需要的自动活动摘要。

另一处错误是把参数仍在传入与已执行统一映射到 StatusState.running。用户看不到工具是否真的开始，计数也容易把意图当成成功操作。ToolCall 因此采用独立的调用阶段类型，仍不自行判定运行事实。

已经建立的展开与阅读层级继续保留：默认组摘要、按需单项详情、左侧工具图标和右侧箭头、无独立行材质、用户展开时通知 Conversation 阅读意图、退出动画结束后才释放详情。共享 disclosure 不改成业务状态引擎。

## 正常路径

宿主送入三条原始记录：两次成功 Read，分别读取 a.ts 和 b.ts；一次成功 Bash，明确执行一个命令。组件显示：

```text
[工具图标] 读取了 2 个文件，运行了 1 个命令  ›
```

展开后的轻量行来自工具身份与目标：

```text
[文件图标] Read  a.ts                         ✓  ›
[文件图标] Read  b.ts                         ✓  ›
[终端图标] Bash  bun run typecheck             ✓  ›
```

目标来自显式宿主适配，不从任意对象字段猜路径。Read 详情可以是文本；Edit 详情可以是 Diff；WebSearch 详情可以是网站图标、标题、链接。成功后不默认打开原始 JSON，不把“工具日志”强行作为所有结果类型。

参数尚未完整时显示“接收参数”，完整待执行显示“等待执行”，真正启动后在同字号、以间距分隔的工具名称与目标文本上共用单一 Shimmer，组内有执行中的调用时摘要同样使用 Shimmer，单项不重复绘制 Spinner 与执行中文字。这些状态记录不进入过去式成功摘要。若整个组还没有成功记录，摘要使用“读取文件、运行命令”等中性活动名，并明确列出当前阶段数量；不能先显示“读取了两个文件”再等待执行结果。

成功与未完成记录混合时，过去式摘要只描述成功部分，旁边同时保留接收参数、等待执行、执行中、失败和取消计数。失败输出可以含有部分结果，但在没有独立成功事实时不计入完成数量；详情仍保留原始结果。

## 公开类型

```tsx
export type ToolCallStatus =
  | "input-streaming"
  | "waiting"
  | "running"
  | "completed"
  | "failed"
  | "cancelled";

export type ToolActivity =
  | { kind: "read" | "edit"; resources?: readonly string[] }
  | { kind: "command" | "web-search" | "search"; count?: number };

export interface ToolCallMetadata {
  label?: string;
  target?: string;
  icon?: ReactNode;
  actor?: string;
  hasDetails?: boolean;
  integration?: string;
  activity?: ToolActivity;
}

export interface ToolCallData<Input = unknown, Output = unknown> {
  id: string;
  toolName: string;
  status: ToolCallStatus;
  input?: Input;
  inputText?: string;
  output?: Output;
  error?: string;
  metadata?: ToolCallMetadata;
}

export type ToolCallMetadataResolver<Call extends ToolCallData = ToolCallData> = (
  call: Call,
) => ToolCallMetadata | undefined;

export type ToolCallProps<Call extends ToolCallData = ToolCallData> = Omit<
  DisclosureProps,
  "title"
> & {
  calls: readonly Call[];
  getMetadata?: ToolCallMetadataResolver<Call>;
  summary?: string;
  icon?: ReactNode;
  actions?: ReactNode;
  renderDetails?: (call: Call) => ReactNode;
  material?: MaterialInput;
};

export type ToolCallItemProps<Call extends ToolCallData = ToolCallData> = DisclosureProps & {
  call: Call;
  getMetadata?: ToolCallMetadataResolver<Call>;
  renderDetails?: (call: Call) => ReactNode;
  children?: ReactNode;
  actions?: ReactNode;
};
```

DisclosureProps 继续来自共享 Collapsible 根，包含 open/defaultOpen/onOpenChange、disabled、ref/render、函数 className/style。defaultOpen 为 false；onOpenChange 保留事件详情与取消能力。根 title 被移除，避免旧阶段概述悄悄退化成原生 title 属性；summary 是明确可选覆盖，不能替换运行、失败等状态提示。组摘要保持单行省略，完整文字保留在 title 中；全部成功不显示调用总数与完成尾缀。

input 是宿主提供的类型化参数快照，inputText 可以保留未完成的原始参数文本。组件不尝试修复或解析不完整 JSON，也不通过字段是否存在推断状态。output 保持原始类型；error 是可直接展示的失败说明。ToolCallData<Input,Output> 便于普通单种调用，根的 Call 泛型则保留 toolName 判别联合和应用扩展字段。

例如 Read 与 Edit 可分别使用不同输出类型。renderDetails 中按 toolName 分支后直接访问 call.output.content 或 call.output.patch；不要求用 id 到另一份数组查数据，不使用 any 或把整个 payload 降为字符串。

运行耗时通过可选的 `ToolCallData.durationMs` 传入，running 显示已运行时间，终态显示最终用时。接收参数和等待执行不显示执行耗时；未知不填估计，组件不建立时钟。相同 ID 更新文本和状态，不新增工具行。

## metadata、分类与计数

两条入口同属宿主：记录可自带 metadata，也可通过 getMetadata 适配原始数据。回调返回对象时整份优先，返回 undefined 才使用记录自带 metadata；不做隐式深合并。适配是同步纯函数，不执行工具、网络请求或状态变更。

组件没有 Read/Bash/Context7 名称猜测表，也不解析命名空间或命令字符串。示例中的工具名映射是可见的宿主配置。未知工具没有 activity/integration 时保留完整 toolName，成功摘要如“调用了 custom_transform”；不能因为名字里含 read 就归为文件读取。

| 元数据                             | 所代表的事实                           | 聚合规则                                           |
| ---------------------------------- | -------------------------------------- | -------------------------------------------------- |
| activity.kind=read/edit            | 宿主确认的文件读取/修改类工具          | 只聚合 completed 记录                              |
| resources                          | 对这次成功调用确认的资源标识           | 按精确字符串跨成功调用去重，分别统计读取与修改文件 |
| command/web-search/search 的 count | 宿主确认的命令或搜索操作数             | 成功调用的非负安全整数相加；不从一次调用默认推成 1 |
| integration                        | 显式集成名称，例如 Context7            | 成功调用按名称去重，显示“使用了 Context7 集成”     |
| label/target/icon/actor            | 工具显示名、真实目标、图标及公开执行者 | 只影响单行显示，不参与分类或数量推断               |

一次批量 Read 可以确认多个资源；多次读取同一资源只计一个文件。资源的规范化和身份由宿主负责，组件不解析绝对路径、大小写或 URI。缺少任一成功记录的 resources 时，该类退回“完成 N 次文件读取调用”，不把已知数量与未知数量拼成一个看似完整的文件数。

命令和搜索的 count 缺失、无效或相加超过安全整数范围时，同类退回成功调用次数。例如没有执行数量证据的 Shell 只能说“完成 2 次命令调用”，不能说“运行 2 个命令”。零是明确已确认的零，不当成未知。

同一调用可以同时有 integration 与一个 activity，两者分别是来源和类别，不代表两次调用；总调用数按 id 计算。没有活动分类但有集成名称时，摘要按集成聚合，不罗列它内部所有工具名。

## 流更新、去重与生命周期

传入列表先按 id 去重：同 id 最后一份快照覆盖前一份，首次出现的位置保持不变。摘要与渲染都消费这一份归一结果，不能一处计数去重、另一处仍渲染两行。组件只处理本次输入快照，不保存会话事件历史、不判断到达顺序之外的版本新旧。

Agent 自行再次调用时采用新 id，原失败保留；同 id 从 input-streaming 更新到 running 再 completed 只计一次调用。参数更新不改变 open，不自动移动焦点或滚动。取消请求本身不改变状态，收到宿主确认后才显示 cancelled；ToolCall 不提供人工重试或取消单个工具的入口；actions 仅用于复制、查看记录等内容操作，整轮停止由 PromptInput 承担。

参数流阶段的 inputText 可增长，完整参数可进入 input；output 可以在运行中出现部分内容。状态由宿主事件决定，出现 output 不能自动改为 completed。组不再要求独立 status，摘要只报告收到的调用事实，不宣布未来不会再追加调用。

Conversation 或应用决定哪些原始工具记录属于一个显示组。ToolCall 不扫描正文、公开 Reasoning 或隐藏 Thinking，也不定义跨内容分段规则。一次模型请求批量发出多个工具调用仍是多条独立记录。

## 详情、动作与视觉

默认调用行只展示工具身份、可选目标与状态，左侧工具图标来自 metadata.icon 或显式类别的默认图标，右侧是 disclosure 箭头。长工具名与目标组合后整行省略并保留完整 title，光效按内容宽度移动，不以 flex-1 撑满空白，不能因 namespaced MCP 名称撑破行宽。失败原因可显示在行内；执行状态与工具图标分开，参数传入显示状态标签，执行中通过文本 Shimmer 表达。

只有提供 renderDetails 或独立 Item.children 才有详情按钮；metadata.hasDetails=false 可显式关闭。renderDetails 优先于 children；只在内容实际挂载期间调用，调用者不得在渲染回调触发请求。

Read 文本组合现有 CodeBlock；Edit 示例组合 CodeBlock language=diff 展示真实 unified diff，不自造 diff 解析器。WebSearch 输出类型含 icon/title/url，详情用链接列表和 Image 展示。应用可在相同回调使用成熟 Diff、表格、图片或专用检索结果组件；ToolCall 不引入通用 payload schema、默认 JSON 视图或按工具名自动加载渲染器。

阶段 Panel 保持轻量行挂载以保存各项 open，重型详情按需挂载。退出判定必须使用 open || transitionStatus !== undefined：Base UI 关闭首帧仍可能是 idle/starting，下一帧才进入 ending；只判断 ending 会在测量前卸载并闪回。该规则由 presence.ts 供组与单项共用。

共享 disclosure 继续拥有 Primitive 接线、焦点可见性、动作光标与阅读意图通知。默认没有 Card、Badge 材质；显式 material 只绘制根的一层表面。单项不建立 live region，组仅播报简短自动摘要与阶段计数，不逐 token 播报参数文本。

## 文件与迁移

| 文件                              | 责任                                          |
| --------------------------------- | --------------------------------------------- |
| tool-call/types.ts                | 原始调用、调用阶段、metadata 和泛型回调类型   |
| tool-call/metadata.ts             | 同 id 最新快照替换与显式 metadata 适配        |
| tool-call/summary.ts              | 已成功活动、可靠单位与阶段数量的纯聚合        |
| tool-call/group.tsx               | 默认自动摘要、轻量清单、根材质与动作          |
| tool-call/item.tsx                | 工具标识/目标、明确状态、泛型详情与展开       |
| tool-call/icon.tsx、indicator.tsx | 工具身份与执行阶段的独立标记                  |
| tool-call/presence.ts             | 保留退出测量和动画期间的详情挂载              |
| tool-call.tsx                     | 泛型根及 ToolCall.Item 点式出口，公开类型出口 |

删除根必填 title/status、逐条 title/summary/actor/icon/hasDetails 的旧模型。真实工具标识改用 toolName，显示适配集中到 metadata。移除旧 StatusState 对 ToolCall 的约束，Plan/Reasoning 的状态类型不受影响。旧输入输出包装和平铺导出不恢复，不保留隐式兼容分支。

MDX、所有 ToolCall 示例、props.ts 的 ToolCall 参数段同步。Conversation、Demo、registry 和包总入口由主线程统一迁移，不能在 ToolCall 内私建另一套会话数据协议来绕过集成。

## 文档与验证

| 能力               | 文档/示例证明                                              |
| ------------------ | ---------------------------------------------------------- |
| 自动摘要           | 最小用法只提供原始调用及显式类别适配，不填写阶段标题       |
| 输入传入与执行分离 | 同 id 的参数片段、等待、执行、返回结果四个快照             |
| 原生结果类型       | Read 文本、Edit unified diff、WebSearch 网站图标/标题/链接 |
| 正确单位           | 批量文件、重复文件、集成聚合、未知工具原名                 |
| 高频调用           | 80 次独立记录默认只显示组摘要                              |
| 错误与取消         | 保留失败，新 id 重试，取消确认前仍是执行中                 |
| 公开覆盖与组合     | 受控/禁用、手工摘要覆盖、独立 Item、单层材质               |

必要测试覆盖各阶段成功计数门槛、重复 id 最新快照与顺序、resources 去重、缺量退回调用数、无效 count、集成/未知工具、泛型详情、默认按需挂载和关闭首帧。已有退出回归必须保留。类型检查应验证判别联合输出未被抹平；静态渲染不作为浏览器动画或视觉验收。

本次不进行浏览器、截图、点击、commit 或新增依赖。安装闭包和 Conversation/Demo 完整构建随主线程集成验证。
