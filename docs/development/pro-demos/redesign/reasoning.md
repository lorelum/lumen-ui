# Reasoning：模型返回的推理内容与阶段摘要

Reasoning 展示宿主实际提供的 reasoning。输入可以是长短不一的原始文本，也可以只是模型给出的摘要标题，例如 `Running final source lint`。组件不生成或改写内容，不以“只能公开摘要”排除已经由宿主提供的原文。

默认体验是一行轻量过程信息：左侧状态图标，中间标题或单行原文预览，右侧只在有全文可展开时显示箭头。工作中使用已有 Shimmer，完成后显示真实耗时；未知耗时只显示完成，不用挂载时间猜测。完整内容原位展开，流式更新、失败或结束不改变用户的展开选择。

## 为什么修改

旧实现只接受 `title/status/children`，标题必须由调用方提供，无法直接接入原始 reasoning；即使没有 children 也产生空展开按钮。它只显示泛用运行状态，缺少 Thinking、原文预览、模型摘要标题、Shimmer 与“思考了多少秒”之间的实际对应关系。`StatusState` 也没有表达内容仍在流入的 streaming。

已有 Shimmer 拥有主题文字、减少动态效果和强制颜色能力；共享 Disclosure 拥有折叠、焦点与 Conversation 内的阅读意图协调。复用两者，不重新绘制光带或创建第二套折叠状态。

## 输入与 API

采用一个明确的输入区分，不为每个模型维护分支。

```ts
type ReasoningStatus = "waiting" | "running" | "streaming" | "completed" | "failed" | "cancelled";

type ReasoningProps = Omit<DisclosureProps, "title"> & {
  status: ReasoningStatus;
  durationMs?: number;
} & (
    | { type: "raw"; text: string; preview?: "label" | "text"; title?: never }
    | { type: "summary"; title: string; text?: string; preview?: never }
  );
```

raw 的 text 是实际原文，允许尚未收到内容时为空字符串；summary 的 title 是模型实际返回的标题，text 是可选的对应完整内容。`preview` 只用于 raw，默认 label；text 模式显示原文的单行省略预览。长短文本都走同一入口，不按长度猜测“摘要”或“原文”。

```tsx
<Reasoning type="raw" text={reasoningText} status="streaming" />
<Reasoning type="raw" text={reasoningText} preview="text" status="streaming" />
<Reasoning type="summary" title="Running final source lint" status="running" />
<Reasoning type="summary" title={summaryTitle} text={summaryBody} status="completed" durationMs={durationMs} />
```

组件内部使用 Markdown 渲染 text。取消旧 children 入口，避免 text 管预览、children 管详情而展示两份不一致内容；这也让“有没有可展开内容”来自明确字符串，不能由一个可能渲染 null 的 ReactNode 猜测。调用方无需为最常见的实际 reasoning 再手写 Markdown。

它仍是 UI 输入，不承担 SDK 事件解析、数据库或请求状态。宿主把模型字段转成 raw/summary 输入，把真实事件转成 status；Conversation 集成复用 ReasoningProps，不再维护仅公开摘要的旧形状。

## 状态的事实含义与可见结果

| status    | 已知事实                                     | raw 主行                             | summary 主行                       | 动效与正文                         |
| --------- | -------------------------------------------- | ------------------------------------ | ---------------------------------- | ---------------------------------- |
| waiting   | 尚未开始或已进入等待，没有正在计算的事实     | 等待思考                             | 模型标题 + 等待中                  | 无 Shimmer，已有 text 仍可展开     |
| running   | 正在执行推理阶段，但没有文本流仍在到达的标记 | Thinking，或 preview=text 的原文预览 | 模型实际标题                       | Shimmer，Markdown 非 streaming     |
| streaming | 推理文本或摘要标题仍在到达                   | Thinking，或原文预览                 | 模型实际标题                       | Shimmer，Markdown streaming        |
| completed | 宿主确认该推理阶段结束                       | 思考了 x 秒；未知则思考完成          | 完成文案，保留实际标题作为次要信息 | 无 Shimmer，保留已有内容和展开状态 |
| failed    | 宿主确认失败                                 | 思考失败                             | 模型标题 + 失败                    | 无 Shimmer，保留已有内容和展开状态 |
| cancelled | 宿主确认取消                                 | 思考已取消                           | 模型标题 + 已取消                  | 无 Shimmer，保留已有内容和展开状态 |

running 和 streaming 都是工作中，但不是互相猜测：前者只确认阶段运行，后者允许 Markdown 使用流式解析。waiting 不是运行动画的同义词，停止按钮点击也不能直接算 cancelled。

`durationMs` 是宿主提供的实际非负有限耗时；零有效，未知省略。组件按秒格式化显示，不内置计时器，不根据 token 数或 render 次数估算。失败和取消可以在状态后附已知耗时，但不能写“思考完成”。

### 展开与文本呈现

`text.trim()` 非空才存在展开入口。summary 只有标题、raw 尚未收到内容、或者正文仅空白时，显示普通行，不渲染 button/箭头/空面板。内容后来到达时才出现可展开入口；open/defaultOpen 继续由同一个 Primitive 管理，不因为生成结束重置。

原文预览保持单行，实际字符串不被截断；省略仅影响可见布局，展开后可以读到完整文本。预览不把原文改写成摘要；不要用首尾拼接、固定字符截断或重复动画冒充完整内容。summary 标题也单行省略，展开有正文时显示正文；没有正文时不为一个长标题制造空详情。

根与触发器保持同一个轻量过程行，状态图标在左、展开箭头在右。Shimmer 只包工作中的可见标题或预览，完成、等待、失败和取消显示普通文字。颜色来自语义变量，无 Badge 胶囊，无额外材质表面。

受控/非受控 open、defaultOpen、onOpenChange、disabled、render 与函数式 className/style 均复用共享 Disclosure 的 Primitive 合同。用户开合且事件未取消时，已有 reading context 通知 Conversation 暂停跟随；程序更新 open 不被误判成用户回看。无 Conversation provider 时独立可用。

## 模块与迁移

`pro/reasoning.tsx` 负责完整组件与公开类型。如果状态文案/格式化适合独立测试，放 `pro/reasoning/presentation.ts`，只保留确有职责的辅助模块。运行依赖为共享 Disclosure、Shimmer、Markdown、Spinner 和 lucide 状态图标；StatusState 不再定义本组件的状态全集。

删除旧 title+children 摘要专用入口及其文档，所有例子迁到 raw/summary。Conversation 的 reasoning 段与默认 renderer、Demo、registry/index 由集成任务一并迁移；不能为了兼容旧示例让新组件继续猜两种来源。共享 Disclosure 和 reading context 只消费不重复实现。

修改一个模型的字段名只影响宿主映射；修改 Thinking 与完成文案只影响本组件呈现；改变跟随策略只影响 Conversation provider。新增一个模型不增加 Reasoning 分支。

## 文档覆盖

文档使用安装、用法、示例、参数四段结构，预览与展开代码同源。

| 读者需求               | 示例           | 必须解释                                                    |
| ---------------------- | -------------- | ----------------------------------------------------------- |
| 直接展示原始 reasoning | 最小用法       | 默认 Thinking 与 Shimmer，展开读到真实原文                  |
| 在单行查看原文进展     | 原文预览       | preview=text 只是视觉省略，全文不丢失                       |
| 展示模型返回的阶段标题 | 模型摘要       | 真实标题 + Shimmer；仅标题无空展开，带 text 才可展开        |
| 继续追加并结束         | 内容更新       | streaming 与 running 的区别，完成显示已知耗时，用户展开保持 |
| 控制展开或禁止开合     | 受控展开       | open 与运行状态独立，disabled 不取消任务                    |
| 表达等待、失败与取消   | 状态           | 不伪造运行事实，已有内容继续可读                            |
| 展示真实耗时           | 状态与结束示例 | durationMs 来源由宿主提供，未知不虚构计时                   |

参数明确区分 raw 的 type/text/preview 与 summary 的 type/title/text，列全共用 status、durationMs 与 Primitive 交互属性。示例里的内容标明是本地 fixture，不暗示实际运行模型。

## 验收边界

静态行为检查覆盖 raw 默认标题与预览、summary 仅标题/有正文、六种状态、已知/未知/零耗时、长短内容与空内容，以及默认/受控展开。重点证明无正文不产生空按钮、实际内容不被改写、结束不把 open 绑定为 false、Shimmer 只在工作中激活。

类型、lint、构建与实际交互证据分别报告。浏览器、截图与点击只按本次明确授权执行，本方案不自动增加验收授权。组件不生成 reasoning，不推断阶段时长，不承接模型运行或服务协议。
