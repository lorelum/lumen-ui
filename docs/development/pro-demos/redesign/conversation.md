# Conversation：长任务的有序阅读流

本方案把 Conversation 从“消息滚动容器”补成可直接组合的任务阅读体验：按轮次保留阅读锚点，处理追加跟随、回看、较早记录加载和新进展提示；在每轮中以发生顺序交替展示正文、公开过程摘要和工具阶段。几十至上百次工具调用是一轮任务的正常规模，默认视图应仍然让人读懂过程与结果。

Conversation 不承接模型协议或工具执行。默认入口 `<Conversation turns={turns} />` 在组件库内部组合 Message、Reasoning、ToolCall 与 Markdown，直接交付完整有序任务流；应用只提供有序展示数据、真实状态和业务回调。本文件定义 Conversation 及其必要依赖的边界；ToolCall 的阶段摘要、调用列表、详情与内部接口以 [ToolCall 方案](./tool-call.md) 为准。这里使用双方约定的 ToolCall 根作为一个连续工具阶段，不另造 `ToolCall.Group`。

## 依据与问题

以下是源码观察，不是浏览器验证结论。

| 证据                                                                     | 可确认的行为                                                          | 对长任务的影响                                                                            |
| ------------------------------------------------------------------------ | --------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| `packages/ui/src/pro/conversation.tsx:16–28`                             | 根只配置初次滚动，使用 `use-stick-to-bottom`，resize 始终采用 instant | 有底部跟随能力，但没有历史插入锚点、主动回看与内容交互的协调合同                          |
| 同文件 `Conversation.Content`、`Conversation.ScrollButton`               | 单一 viewport、固定内容行宽、离底后出现回底按钮                       | 基础滚动边界正确；不知道新增进展、轮次边界或加载较早记录的结果                            |
| `packages/ui/src/pro/message.tsx`                                        | Message 提供身份、内容、操作和复制；Content 是普通节点容器            | 可复用，不必把 Message 替换成厂商消息解析器；还缺少多段正文与过程交替的公开示范及默认节奏 |
| `apps/playground/src/features/agent/model/scenarios.ts` 的 `DemoMessage` | `content: string` 配一个可选 `tool?: DemoTool`                        | 类型直接限制每条最多一次工具；无法保真表达“正文—工具—正文—工具—结果”                      |
| `views/AgentMessages.tsx:44–52`                                          | 按固定字段顺序渲染，指定 ID 时插入 Plan，工具总在完整正文前           | 即使增加 tool 数组，仍会把过程压成一段前置附件；阶段位置与用户实际读到的顺序脱节          |
| `hooks/useAgentConversation.ts` 的 `send`、`retryTool`                   | send 只流式修改一个 content；重试以 messageId 定位唯一 tool           | 无法证明一轮百次工具、并行完成、旧调用更新、过程回看或错误定位                            |
| `views/AgentDemo.tsx`                                                    | `Conversation key={task}`、AppShell panels、Composer 在 viewport 外   | 独立滚动边界可保留；切任务重新挂载意味着滚动位置重置，不能宣称已有跨任务恢复              |
| `docs/development/pro-demos/agent-product.md`                            | 示例建议“两三条固定消息”“单个具名工具”                                | 适合原子组件入门，不能继续作为完整 Agent 工作台的主要规模                                 |
| `apps/site/content/docs/roadmap.mdx`、`packages/ui/src/pro/`             | Reasoning 被列为待开发；没有 Reasoning 源码/公开导出                  | 不能把公开摘要能力写成已有依赖；完整新体验必须实际交付 Reasoning                          |

已有可复用原子组件包括 Accordion、Markdown、Status、Spinner、Button、CodeBlock、Attachment、Sources、ToolConfirmation。Conversation 已安装 `use-stick-to-bottom@1.1.6`；先沿用已有内核，不因本方案改造立即换滚动库。VirtualList 同样属于路线图规划，本方案不把它当作已存在能力。

## 用户实际看到什么

用户提交“检查导航与对话布局，修复问题并给出验证结果”后，视图保留原请求，下面是一轮连续助手输出，不为每次工具调用重复头像和“Lumen”标题：

1. 普通正文：“先核对布局与滚动行为，再定位需要修改的位置。”
2. 一个轻量公开摘要入口：“核对页面结构”，默认收起；展开显示来源提供的简短过程说明。
3. 一个紧凑工具阶段：“检查实现 · 28 次调用 · 已完成”。收起时没有 28 张卡片。
4. 普通正文：“消息列表有独立 viewport，但加载较早记录时需要保留阅读位置。”
5. 第二个工具阶段：“修改与验证 · 42 次调用 · 正在运行”。摘要持续显示真实运行/错误情况。
6. 正文补充、另一段公开摘要、后续工具阶段可以继续交替；最终结果仍是普通正文，可复制、查看来源和产物。

这些段落的顺序由应用给出的有序内容决定。正文或公开摘要会结束此前的连续工具阶段；不能跨过正文把前后两个阶段合并。并行调用属于它第一次出现的阶段，完成时原位更新，即使其后已经出现正文，也不能搬到末尾。没有公开摘要就不渲染 Reasoning，不生成“正在思考”的虚构内容。

工具阶段展开只打开需要的调用列表，再打开某一次的详情。阶段是否展开、是否存在失败、是否运行中是不同维度；失败必须在收起摘要中可发现，不能靠强制展开全部内容通知用户。阶段层面的具体规则由 ToolCall 拥有。

### 跟随与回看

- 初次进入默认为最新位置。`initialScroll="preserve"` 适合从开头阅读已有记录，只表示本次挂载不主动到底；不承诺跨任务持久恢复。
- 用户跟随最新进展时，当前正文增长、阶段摘要更新、新段出现都保持底部可见。内容变更不能重挂载既有段或重置展开状态。
- 用户向上滚动，或者主动展开某段历史内容，进入阅读状态；新正文和旧工具的状态更新都不能把视口拉回底部。
- 阅读期间有新内容/状态时，回底按钮显示“有新进展 · 回到最新”；没有新进展时显示“回到最新”。不把 token 个数当成未读消息数，也不按 DOM resize 误报新进展。
- 点击回底按钮滚到最新并恢复跟随；键盘操作时焦点转到 viewport，按钮消失后仍有明确的阅读目标，不跳进正文。手动滚动到末尾也恢复跟随。
- 展开、收起内容时保留触发位置，焦点仍在触发器。尤其不能在底部展开一个较早阶段后，因内容变高立即自动滑到阶段最下方。
- 等待用户操作、失败、取消和完成由宿主状态表达。停止按钮的点击只是请求停止；Conversation 不把点击自动转换成已取消，也不删除已经生成的正文或工具结果。

### 加载较早记录

顶部有明确的“加载较早记录”按钮；点击后在原位显示“正在加载”，重复操作被阻止。加载完成把较早的完整轮次插到列表头，原先可见内容保持原位置；用户可以主动向上查看新加载的记录。加载失败保留全部已展示内容，在同一位置显示“加载失败，重试”。没有更多历史时显示“已到最早记录”，不保留无效按钮。

加载网络请求、分页游标和去重仍归应用。Conversation.History 负责加载入口和错误呈现；Conversation 负责记录及恢复阅读锚点，应用无需复制滚动高度计算。请求期间用户继续滚动时，以插入发生前的可见位置为准，不把人送回点击加载那一刻。加载期间有尾部新内容时也不重新开始跟随。

## 公开入口：默认交付完整任务流

推荐入口是 `<Conversation turns={turns} />`。根在内部生成 Content、Turn、Message、Message.Body、Reasoning、ToolCall、Markdown 和 ScrollButton，按数组顺序渲染。调用方不用先写一套 AgentMessages renderer，才能拥有正文和工具交替的基本体验。

保留 `children` 低层组合用于已有消息 renderer 和特殊布局；`turns` 与 `children` 在类型上互斥，不能不清楚地同时生效。低层组合不是文档最小用法，也不能用它代替默认入口的交付。

```tsx
import { Conversation, type ConversationTurnData } from "@lorelum/lumen-ui/pro/conversation";

// 目标 API；calls/detail 内容由应用提供，不需要 SDK 类型。
const turns: ConversationTurnData[] = [
  {
    id: "check-layout",
    label: "检查导航与对话布局",
    messages: [
      {
        id: "request",
        from: "user",
        parts: [{ id: "request-text", type: "text", text: "检查导航与对话布局。" }],
      },
      {
        id: "response",
        from: "assistant",
        parts: [
          { id: "opening", type: "text", text: "先核对布局与滚动行为。" },
          {
            id: "summary",
            type: "reasoning",
            title: "核对页面结构",
            summary: publicSummary,
            status: "completed",
          },
          {
            id: "inspection",
            type: "tools",
            tools: {
              title: "检查实现",
              status: "completed",
              calls: inspectionCalls,
              renderDetails: (call) => details[call.id],
            },
          },
          { id: "finding", type: "text", text: intermediateText },
          {
            id: "verification",
            type: "tools",
            tools: {
              title: "修改与验证",
              status: verificationStatus,
              calls: verificationCalls,
              renderDetails: (call) => details[call.id],
            },
          },
          { id: "result", type: "text", text: resultText, streaming: true },
        ],
      },
    ],
  },
];

<Conversation turns={turns} updateKey={visibleRevision} />;
```

正文按原位置渲染 Markdown；Reasoning 接收原位置的公开摘要；每个 tools 段直接组合 ToolCall 的完整默认阶段，不在 Conversation 再实现一次计数或折叠。稳定的 turn/message/part ID 作为 key；只修改正文的 text 或已有 call 状态，不重建整轮组件。用户默认气泡、助手默认普通正文，默认身份名称分别为“你”“助手”“系统”，可用 label 替换。默认助手复制动作只复制该消息的 text 段，以两个换行连接，公开摘要和工具日志不混入。

必要展示类型如下。它们是可包含 ReactNode/回调的 UI 输入，不是传输协议、数据库结构或 Agent 运行时 schema。

```ts
import type { ToolCallProps } from "./tool-call";
import type { StatusState } from "../components/status";
import type { MessageFrom } from "./message";

type ConversationPart =
  | { id: string; type: "text"; text: string; streaming?: boolean }
  | {
      id: string;
      type: "reasoning";
      title: string;
      summary: string;
      status: StatusState;
      durationMs?: number;
    }
  | { id: string; type: "tools"; tools: ToolCallProps }
  | { id: string; type: "custom"; content: React.ReactNode };

type ConversationMessageData = {
  id: string;
  from: MessageFrom;
  label?: string;
  parts: readonly ConversationPart[];
  actions?: React.ReactNode; // 省略：助手显示正文复制；null：不显示动作
};
type ConversationTurnData = {
  id: string;
  label: string;
  messages: readonly ConversationMessageData[];
};
type ConversationHistoryState = "available" | "loading" | "error" | "complete";
type ConversationHistoryOptions = {
  state: ConversationHistoryState;
  onLoad: () => void;
};
type ConversationProps = Omit<React.ComponentPropsWithRef<"div">, "children"> & {
  initialScroll?: "end" | "preserve"; // 默认 end
  updateKey?: string | number;
} & (
    | {
        turns: readonly ConversationTurnData[];
        history?: ConversationHistoryOptions;
        children?: never;
      }
    | { turns?: never; history?: never; children: React.ReactNode }
  );
```

`custom` 是顺序内的内容槽：来源、Attachment、确认、提问或业务产物入口放在真正出现的位置；Conversation 原位渲染，不移到统一尾部。它不是第二种执行模型。需要自定义某段正文时也可直接使用 custom 组合 Markdown；不为所有内容同时暴露 renderer、render prop、slot 和插件注册表。Message actions 是一个单独的明确插槽，省略和 null 的含义不同。

ToolCallProps 直接复用工具组件的已设计公开类型；Conversation 不复制 calls 的状态枚举、细节渲染回调或展开属性。Reasoning 的展示输入保持较窄；需要外部控制摘要展开时，可在 custom 中组合独立 Reasoning。这样默认路径覆盖大多数任务流，特殊交互仍有逃生口，不需要把主入口扩大成任意协议解释器。

`updateKey` 是可选的可见进展版本；应用在有新段、正文变化或工具状态变化时改变它，修改主题或展开状态时不改变。省略时仍完整支持跟随与回看，但按钮只显示“回到最新”；组件不读取任意 custom children 计算“新增几条”。值只比较是否变化，不要求单调递增，也不承担服务器版本或并发控制。初次挂载不算未读；回到最新清除本地“有新进展”。

### 低层部件与独立 Message / Reasoning

Content、Turn、History、ScrollButton 仍有公开点式接口；默认 renderer 复用同一份部件，不能另写一套滚动与历史路径。

```ts
type ConversationTurnProps = React.ComponentPropsWithRef<"section"> & {
  id: string; // 稳定轮次 ID，也用作 DOM id
  label: string; // 可访问名称，不额外画标题
};
type ConversationHistoryProps = Omit<React.ComponentPropsWithRef<"div">, "children"> &
  ConversationHistoryOptions;
type MessageBodyProps = React.ComponentPropsWithRef<"div">;
type ReasoningProps = React.ComponentPropsWithRef<"div"> & {
  title: string;
  status: StatusState;
  open?: boolean;
  defaultOpen?: boolean; // 默认 false
  onOpenChange?: (open: boolean, details: ReasoningChangeDetails) => void;
  durationMs?: number; // 来源提供的实际耗时，省略就不显示
};
```

`Message.Body` 统一同一条助手消息内正文、Reasoning、ToolCall 的纵向节奏和宽度，不包表面、不改顺序、不遍历 children 猜类型。Message.Content 仍是正文与气泡的表面拥有者；用户消息无需 Body。它消除每个调用者重复的 `mb-5`、`mt-5`，不是消息协议 renderer；默认 Conversation renderer 才负责将上述展示类型组合成完整体验。

Turn 的 section 关联 label，形成可导航的轮次区域；id 保持稳定且同页唯一。默认数据入口自动生成 Turn；低层自定义入口使用历史加载时需显式包 Turn。一个轮次包含原请求与这一轮任务的助手输出，不等于一次工具调用或一次网络响应。

History 的状态受控。onLoad 在 available/error 时调用，业务必须据真实请求进入 loading，再进入 available/complete/error；不把 Promise resolve 直接当作 React 已提交记录。组件展示状态，不另建第二份请求状态。按钮、loading/error 提示和锚点保留内置。

## 方案比较

只增加 Turn/History、仍要求业务自行组合整套 Message/Reasoning/ToolCall，会继续把正常任务流交付成滚动壳，因此不采用。让 Conversation 直接读取某个 AI SDK 的消息，能减少一处映射，却把库锁在角色、工具和协议生命周期中，也不采用。

推荐展示数据入口加有限 custom 槽：库真正拥有默认 renderer、顺序保真与完整阅读交互，应用只把真实数据转为有序显示段。代价是新增一组窄的公开展示类型及 Message/Reasoning/ToolCall 运行依赖；这个代价正是完整 Pro 组件的责任，不能为了“可自由组合”把它重新转嫁给每个业务项目。

## 数据顺序与状态所有者

Demo 把 `content + tool?` 改为有序 parts，直接采用或映射为上述 `ConversationTurnData`。保留 callId、partId 等局部 fixture 身份，不引入服务器事件 schema。附件、来源、产物、确认和提问通过 custom 段放在真实位置；不能重新堆成固定尾部字段。

默认 renderer 位于组件包，顺序按输入数组保真。宿主拥有数据发生顺序以及并行调用归属；组件不把语义不相邻的工具段合并。应用接入时不再编写一个穷尽 switch 重做正常文字/摘要/工具呈现；只有宿主协议到展示类型的转换与业务 custom 内容留在应用。

| 状态 / 规则                              | 唯一 owner                     | 生命周期                             |
| ---------------------------------------- | ------------------------------ | ------------------------------------ |
| 轮次/段/调用的 ID 与顺序，正文和公开摘要 | 应用/宿主数据                  | 当前任务；是否持久化由宿主决定       |
| 首次连续调用成段、并行调用留原段         | 应用的数据映射或 demo fixture  | 内容创建时确定，状态更新不重排       |
| 工具阶段摘要、调用详情、折叠状态         | ToolCall                       | 组件实例；按该方案受控或非受控       |
| 公开摘要的展开与状态呈现                 | Reasoning                      | 组件实例；默认收起，用户操作优先     |
| 有序展示段的默认呈现、身份与默认复制范围 | Conversation 默认 renderer     | 按稳定 ID 组合现有组件，不改业务顺序 |
| 正文/过程之间的节奏与消息操作位置        | Message.Body / Message.Actions | 纯布局，无业务状态                   |
| 跟随/阅读模式、未读进展标志、可见锚点    | Conversation                   | 当前挂载实例，不写 localStorage      |
| 历史请求、请求中/错误/结束、记录去重     | 应用                           | 当前任务请求；组件不代发或重试网络   |
| 加载入口、加载反馈、插入后位置恢复       | History + Conversation         | 当前 viewport                        |
| 请求停止、实际取消、重试结果             | 应用                           | 不由动画、计时或 UI 点击推断         |

Message.Copy 仍复制显式传入的 value。Demo 由有序正文段生成 copyableAnswer，不把隐藏工具 JSON、授权请求或公开摘要默默混入“复制消息”。若产品需要复制整个记录，应是另一个明确命名的动作。

## 真实依赖 DAG

实线是包运行依赖，虚线是可选公开内容组合。默认 Conversation 必须实际组合其依赖，不能只在 demo 中导入它们。

```mermaid
flowchart TD
  Demo[AgentDemo] --> C[Conversation]
  C --> Renderer[默认 render-messages]
  Renderer --> M[Message / Message.Body]
  Renderer --> R[Reasoning 新增]
  Renderer --> T[ToolCall]
  Renderer --> Markdown[Markdown]
  C --> Stick[use-stick-to-bottom]
  C --> Button[Button]
  C --> Reading[私有 reading-context]
  M --> Button
  M --> Material[共享材质配方]
  R --> Disclosure[共享 Disclosure / Base UI Collapsible]
  R --> Spinner[Spinner / 状态图标]
  R --> Reading
  T --> Reading
  Demo -.custom 内容.-> Custom[Attachment / Sources / ToolConfirmation]
```

ToolCall 的其余原子依赖由其方案列出。独立 Message 不导入 Reasoning 或 ToolCall；独立 Reasoning 接受 children，其 Markdown 由 Conversation 默认 renderer 或独立用法组合。没有反向依赖：ToolCall 和 Reasoning 只读取私有可选 reading context，不导入 Conversation 根。

Conversation 的 npm/shadcn 安装闭包包含 Message、Reasoning、ToolCall、Markdown 及其必要依赖。低层 children 用法保留布局自由，但本方案不承诺把完整组件拆成一个同名超轻版本以省依赖；若以后有真实独立滚动内核消费者，再依据包体与需求决定单独入口。

### 展开与滚动的内部协作

`packages/ui/src/pro/shared/reading-context.tsx` 提供 `ConversationReadingContext` 与内部 `useConversationReading()`。context 值为 `{ beginReading: () => void } | null`，hook 在缺少 provider 时返回稳定 no-op 对象。Conversation 创建 provider；Reasoning 和 ToolCall 在用户展开/收起导致布局变化之前通知 `beginReading()`，离开 Conversation 时调用为空操作。这个上下文只传递“用户主动阅读”意图，不包含消息模型、工具状态或详情，也不从 DOM 选择器猜哪种按钮被点击。

Conversation 收到该意图后停止底部锁定，保持操作点；展开完成不会自动恢复跟随。受控 open 由宿主自行更新而非用户操作时，不应无条件中止跟随。公开 onOpenChange 仍保留内核事件语义；内部通知不能吞掉 preventDefault 或抢焦点。

这个小范围内部协作的成本是一份 context 文件和 registry 文件闭包；收益是同一个公开组件在 Conversation 内默认不会破坏阅读，应用不必逐个 wiring onOpenChange。它已经有两个真实消费者，不演化成通用事件总线。没有 Conversation provider 时 Reasoning/ToolCall 完全独立可用。shadcn 复制时三者必须引用同一个共享文件路径，不能各生成一份 React context。

## 实现位置与滚动机制

| 文件 / 符号                                    | 责任                                                                                      |
| ---------------------------------------------- | ----------------------------------------------------------------------------------------- |
| `pro/conversation.tsx`                         | 公共根与互斥的数据/children 入口，保留 Content / ScrollButton，增加 Turn / History        |
| `pro/conversation/render-messages.tsx`         | 默认有序 renderer，组合 Message/Reasoning/ToolCall/Markdown，稳定 ID、身份和默认复制范围  |
| `pro/conversation/use-reading-position.ts`     | 如实现复杂度需要独立模块，集中底部模式、Turn 锚点、历史插入修正；不含请求状态             |
| `pro/shared/reading-context.tsx`               | 可选阅读意图的唯一 context，三个 Pro 共用                                                 |
| `pro/message.tsx` 的 Message.Body              | 同一助手消息中有序段的排版，消除应用级间距包装                                            |
| `pro/reasoning.tsx`                            | 独立公开过程摘要，组合共享 Disclosure 和无表面状态图标，默认收起                          |
| `playground/.../model/scenarios.ts`            | 有序长任务 fixtures；稳定 turn/part/call ID                                               |
| `playground/.../hooks/useAgentConversation.ts` | 短小本地事件播放与停止、单次调用更新；不新增 runtime/store                                |
| `playground/.../views/AgentMessages.tsx`       | 删除普通消息 renderer；必要的业务 custom 内容拆为已有具名视图，不再承担正文/过程/工具布局 |

现状调用链为：选任务 → useAgentConversation 复制 fixtures → AgentMessages 按字段固定排版 → Conversation 观察总高度 → use-stick-to-bottom 处理底部。目标链为：选任务 → hook 提供有序展示轮次/段与 visibleRevision → Conversation 默认 renderer 按段顺序组合公共组件 → Turn 注册稳定锚点 → Conversation 按跟随或阅读模式处理布局变化。错误只改变相应段与阶段摘要；重试按调用 ID 更新原项，最终结果保留。

实现先核对安装版本 `use-stick-to-bottom` 的停止跟随和恢复接口，复用它处理正常尾部增长；本方案只补实际缺失的历史锚点和显式阅读意图，不再写一份完整滚动引擎。

历史插入时，记录当前首个可见 Turn 的元素与相对 viewport 的偏移。在更早 Turn 提交到 DOM 后、绘制前，用该既有元素位置差校正 scrollTop。锚点在请求等待期间随用户阅读更新，只有已确认的头部插入使用此校正；不把尾部 token 增长当作历史插入。没有原内容时按 initialScroll 处理，不做空锚点恢复。锚点所属记录被应用删除时，保留浏览器夹定后的当前位置，不猜另一轮的语义位置。

展开/收起与图片/代码加载的可变高度先沿用浏览器滚动锚定并解除底部锁定；必要的受控几何修正围绕实际触发节点，不通过全局 `scrollHeight` 差补偿所有变化。实现验收必须同时有前插历史与尾部更新，避免把一个正确、一个错误的补偿叠在一起。

默认不虚拟化正文和调用摘要：一轮百次调用先由 ToolCall 的折叠/详情按需挂载约束重内容。百次调用的代表场景必须检查实际节点、更新范围和展开开销。只有该规模实测仍有明显阻塞，才评估成熟虚拟化内核；不能先加入尚未交付的 VirtualList，再声称长任务问题已经解决。跨大量历史轮次的无限窗口化另行依据真实数据规模设计，历史分页接口不会阻碍此演进。

## Message 与 Reasoning 的交付顺序

1. **先交付 ToolCall 与 Message.Body**。Message 保留身份、用户气泡、正文、复制；补 Body 及有序多段例子，不把其重写成自动识别角色/工具的消息协议层。
2. **交付 Reasoning**。这是新组件，不是 Conversation 的私有折叠 div。它展示来源给出的公开过程说明；默认收起，触发行包括 title、真实状态和可选真实耗时，展开后只展示 children。没有内容就由调用方不渲染；不推测内部推理，不自动生成说明。
3. **交付 Conversation 的默认 renderer 与阅读能力**。先完成 turns 最小完整入口，再保留单 viewport 并补 Turn、History、updateKey 和可选阅读 context；组件自身的基础用法不要求等待完整 AgentRun、Plan 或后端模型层。
4. **用同一套有序 fixture 接入工作台**。文档短例展示一个机制；工作台主例必须体现一轮多阶段、百次工具、正文和公开摘要交替。只有完整组合可用，才能把工作台的长任务阅读列为交付。

Reasoning 的默认收起与用户手动展开独立于运行状态。完成不突然收起用户正在读的摘要；running 不自动展开。Status 的 live 提示限于有意义的状态变化，不能让每个摘要/工具 token 都被播报；整段 Conversation 不设 `aria-live`。加载结果提示使用单独 polite 状态区，不播报完整历史。

Conversation、Turn、Message.Body 和普通助手正文没有独立材质。用户气泡沿用 Message.Content 的中性 Flat；Reasoning 与工具阶段的主视图为轻量文字行，展开内容的表面由各自组件方案决定。回到最新按钮复用 Button Glass。不能把整轮、消息、过程段、每次调用层层包成玻璃卡片，也不在 playground 覆盖字号、颜色、圆角兜底。

## 文档覆盖表

四段结构沿用安装、用法、示例、参数。每个 Preview 来自实际自包含 TSX；下表不是要求拆成同样数量的章节。

| 读者要做什么           | 参数或组合                               | 示例位置                                | 必须讲清                                                                  |
| ---------------------- | ---------------------------------------- | --------------------------------------- | ------------------------------------------------------------------------- |
| 展示一轮有结果的任务   | Conversation turns 默认入口              | 用法                                    | 有序段、身份只出现一次、不是先全部工具再全部正文                          |
| 跟随新的正文和工具进展 | updateKey + ScrollButton                 | 追加与回看                              | 什么算可见进展，滚离底部后不抢位置，恢复跟随入口                          |
| 回看一个长工具阶段     | ToolCall 与阅读 context                  | 长任务                                  | 默认百次调用，展开完成的旧阶段不会跳到底部；不重复 ToolCall 内部 API 文档 |
| 读取来源提供的公开摘要 | Reasoning                                | Message 的过程组合，并链接 Reasoning 页 | 不是模型内部推理；状态不控制用户展开选择                                  |
| 读取较早记录           | History + Turn                           | 加载较早记录                            | 成功前插保位、请求中可继续阅读、失败重试、无更多历史                      |
| 从开头阅读静态记录     | initialScroll="preserve"                 | 从头阅读                                | 初始行为不是跨任务位置恢复                                                |
| 接入自己已有的数据     | turns/messages/parts 与 custom 内容槽    | 有序内容                                | SDK 转换留在应用；默认 renderer 在组件库，组件承担布局、摘要、折叠、滚动  |
| 自定义可访问名称与定位 | Turn id/label；Content viewportProps/ref | 参数与简短说明                          | id 唯一稳定，viewport 是唯一滚动节点，ref 分别指向什么                    |
| 控制较长公开摘要       | Reasoning open/defaultOpen/onOpenChange  | Reasoning 页                            | 受控/非受控、完成不抢展开状态、durationMs 不伪造                          |
| 复制最终答复           | Message.Copy value                       | Message 页                              | 复制范围显式，工具日志与公开摘要不自动混入                                |

参数区逐个列出 Conversation、Content、Turn、History、ScrollButton；Message 页加入 Body，并解释多次 Content；Reasoning 独立安装与参数文档。所有 npm 子路径、registry 文件闭包、公开入口、props 数据和 roadmap 同步。安装 Conversation 必须带齐默认 renderer 的真实运行依赖；custom 槽额外使用的独立组件在例子中说明。

## 迁移与删除

- 删除 DemoMessage 的单值 `tool?` 与固定 `content` 主体形状，迁为有序 parts；同步已有附件、确认、提问、来源与产物，不能用旧字段继续拼一个固定尾部。
- 删除 AgentMessages 的普通消息 renderer，移除“工具先于正文”的固定分支、`release-answer` ID 特判、`mt-5/mb-5` 的内容分段包装；Plan 若继续展示，应是数据明确指定的 custom 段。保留主线程将文件入口改为 Attachment、AgentInspector 使用 AgentFileView 的独立改动，不恢复已移除的 Artifact 库组件。
- 将 AgentToolCall 改成极薄的数据映射或删除，由 ToolCall 新根直接承接阶段和调用；不留下旧 Trigger/Content 调用路径包装新根。具体删除依照 ToolCall 方案。
- 重试定位从 messageId 改为稳定 callId，不能重试某一工具时替换整轮消息。多次调用完成允许乱序更新，但原有段顺序不变。
- 保留 Conversation.Content/ScrollButton 与 Message 既有合法用途；新增部件不是改名理由。旧 demo 三个 Conversation 示例按新覆盖表改写，避免只有增长一段文字的示例继续代表长任务。
- 修改 agent-product.md 的消息与工具展示规模：原子组件入门例仍可很短，完整工作台以真实长任务为主。同步 roadmap 中 Reasoning 和 Conversation 描述，仅在相应实现、安装与文档交付后移动完成清单。
- 不修改用户正在调整的 theme 材质文件；本设计不以改主题掩盖结构问题。

## 验收与阶段边界

本文件定义设计和验收边界。实施时完成与本次范围匹配的类型、lint、构建、安装闭包和源码结构检查；浏览器、截图和点击验收只在用户明确要求后执行，不由这里的清单自动授权。

行为验收场景需具备以下可观察结果：

- 同一轮至少 100 次调用，分布于多个工具阶段；正文、公开摘要、工具阶段交替，页面初始状态仍能直接阅读中间判断和最终结果。
- 在尾部持续更新时向上阅读、展开已完成阶段和单次详情，视口与展开状态保持；回到最新后恢复跟随。
- 旧阶段中的并行调用在新正文出现后完成，原位更新，摘要数量与状态正确，不移动到最新阶段。
- 加载较早轮次成功/失败/结束三条路径完整；加载中继续滚动或尾部继续输出，旧可见内容不跳转，失败后已有内容可用。
- 停止、真实取消、失败与重试只改变真实状态，不把已存在结果清空；重试一个 call 不重置其他段或展开选择。
- 单独使用 Reasoning/ToolCall 不需要 Conversation；放进 Conversation 时无需业务手写展开滚动协调。复制安装后 context 同一性仍成立。
- 键盘展开、折叠和回到最新有明确可访问名称、正确焦点与状态提示；减少动态效果时仍可完成全部阅读操作。

结构检查重点是：发生顺序 owner 只有应用数据，默认有序呈现与阅读 owner 只有 Conversation，工具折叠只有 ToolCall，正文表面与节奏只有 Message，公开摘要只有 Reasoning。更换宿主 SDK 只修改应用映射；修改公开摘要默认展开规则只修改 Reasoning 及其测试/文档；不能迫使 Conversation 解析 SDK 消息。

不加入 AgentRun、消息数据库、请求调度器、推理生成器、跨任务滚动持久化或虚拟化框架。它们不是完成这一轮长任务阅读的前提。若百次调用的实际测量证明折叠和按需详情仍不足，再单独决定虚拟化边界，保留真实测量作为依据。
