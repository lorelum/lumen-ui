# Pro 职责、公开组合与代码架构

Pro 的边界是可以从 demo 中独立拿走的一段 UI 交互。它接收数据和回调，组合已有原子；任务语义、模拟脚本、数据持久化、路由和运行生命周期留在应用。下面的类型和 JSX 是拟议 API 草案，用来固定职责与可组合性；实现时还需与真实 DOM/Primitive 类型对齐，不将示意中的省略部分当成隐含实现。

## Pro 建设顺序与边界

路线图中的 P0/P1/P2 是能力候选池。本次按真实使用路径安排 A–D 批次；不因名单存在就一次创建所有目录。

| 批次与 Pro                  | 增值及首版公开部件                                                                                      | 直接原子依赖                                                  | Pro 依赖                 | 状态与应用边界                                                                  |
| --------------------------- | ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------ | ------------------------------------------------------------------------------- |
| A AppShell                  | 固定视口、导航槽、页头槽、主区与面板滚动分工；`Navigation/Header/Main/Aside`                            | Separator                                                     | 无                       | 只拥有布局；不产生任务/路由/导航配置，不请求数据                                |
| A Sidebar                   | 折叠导航与窄屏 Drawer、统一活动项和图标提示；`Panel/Header/Content/Footer/Group/Item/Trigger`           | Button、Drawer、Tooltip、ScrollArea、Separator                | 无                       | mode、drawer open 支持受控/非受控；active item 与导航由应用控制                 |
| A PageHeader                | 标题、说明、面包屑与操作对齐；`Breadcrumb/Title/Description/Actions`                                    | Breadcrumb、Button（调用方按需）                              | 无                       | 无业务状态；窄屏次要动作由调用方明确放 Dropdown，不解析任意 children 自动搬 DOM |
| A Conversation              | 原生滚动、底部跟随、历史锚点、回到底部；`Viewport/Content/Empty/ScrollToBottom`                         | ScrollArea、Button、Spinner                                   | 无，Message 是 children  | 自己持有滚动状态；消息、加载和错误由应用提供                                    |
| A Message                   | 身份、正文、附件和操作布局；`Header/Author/Content/Attachments/Actions`                                 | Avatar、Attachment、Markdown、Button、Status                  | 无                       | 不创建消息、不做 retry policy；status 来自调用方                                |
| A PromptInput               | 一层输入表面、IME/发送快捷键、附件区、发送/停止入口；`Textarea/Attachments/Toolbar/Actions/Submit/Stop` | Textarea、Attachment、Button、Dropzone、Alert、Spinner        | 无                       | text/defaultText、onTextChange 支持两种模式；附件和 run 状态由应用持有          |
| A ModelSelector             | 模型搜索、分组、选中摘要、能力与不可用说明；`Trigger/Content/Group/Item/Capability`                     | Combobox、Badge、Avatar、Status                               | 无                       | model ID、open/query 沿选择内核；列表/能力由调用方给出，不发现 provider         |
| B ToolCall                  | 有语义的输入/输出/错误、状态摘要与默认展开策略；`Summary/Input/Output/Error/Actions`                    | Accordion、Status、CodeBlock、Alert、Button                   | 无                       | expanded 支持受控/非受控；执行状态与结果由调用方传入                            |
| B Sources                   | 编号来源列表、片段、引用定位和预览组合；`List/Item/Title/Excerpt/Actions`                               | Citation、Popup、Button、Skeleton                             | 无                       | selection 可受控/非受控；数据/打开URL/消息定位外置                              |
| B Artifact                  | 不同产物的共同标题、版本、预览/源码与操作；`Header/Title/Versions/Toolbar/Preview/Source/Actions`       | Tabs、Select、Markdown、CodeBlock、Image、Button、Empty       | 无                       | version/mode 支持受控/非受控；正文、下载、版本集合由应用拥有                    |
| C ToolConfirmation          | 动作影响、目标与决定反馈；`Summary/Details/Actions/Accept/Reject`                                       | Alert、Button、CodeBlock、Status                              | 无，可放 ToolCall.Output | 决策状态完全受控，回调不自行设为允许；不执行授权/幂等                           |
| C Question                  | 一组追问的表单布局、必填反馈与已答复呈现；`Title/Description/Field/Actions/Submit`                      | Field、Form、Input、Textarea、Radio、Checkbox、Button、Status | 无                       | 草稿 values/defaultValues 可两种模式；answer/submitting/closed 由应用控制       |
| C Plan                      | 可读步骤及派生完成数、折叠；`Summary/Step/StepTitle/StepDescription`                                    | Accordion、Status、Progress                                   | 无                       | open 本地可控；步骤/顺序/状态受控，不启动任务，不默认编辑                       |
| D FilterBar                 | 条件布局、已应用 chips、清除与移动端收纳；`Search/Fields/Applied/Clear`                                 | Input、Badge、Button、Popup、Select、Combobox、DatePicker     | 无                       | 泛型 filters/defaultFilters、onFiltersChange；不解释业务条件或执行过滤          |
| D DataTable（条件成立再抽） | 统一工具栏、加载/空/错、选中摘要和分页组合；`Toolbar/Selection/Content/Footer`                          | Table、Checkbox、Pagination、Empty、Alert、Button、Skeleton   | FilterBar 可选           | rows、sorting、pagination、selection 受控；不建列算法或请求引擎                 |

AppShell 与 Sidebar 不强互相依赖；PageHeader 也不是 Shell 必选部件。Dashboard 使用整页 main 滚动；Agent 使用 main 内独立面板滚动。两者通过组合表达，不能靠 `isAgent/showComposer/hasInspector` 等分支进入一个业务大壳。

`ModelSelector` 的价值不只是把 Combobox 改名：它定义选中摘要、能力标签、禁用原因与模型分组布局，但搜索/键盘/选中仍由 Combobox 承担。`ToolCall` 的价值不只是 Accordion 加图标：它定义输入、输出、错误与生命周期的可读映射，失败默认展开、成功摘要可折叠；不重复实现展开内核。

Sources 与单个 Citation 也不同：Citation 处理一个引用的触发/浮层，Sources 处理多来源编号、片段与定位组合。Artifact 则不等于通用 Tabs；它提供版本与预览/源码的共同操作结构，但不承担生成、存储或执行。

### 表面、材质、焦点与交互光

Pro复用已有材质、阴影和交互策略，只在真实表面绘制一次；结构根与文字部件不因“Pro”身份增加玻璃。默认亮色染白、暗色中性表面来自同一语义变量，所有行都支持最近Provider的pointer与减少动态效果规则。

| 部件                                   | 真实表面与默认材质/阴影                                                                              | 焦点、hover与组合边界                                                                                              |
| -------------------------------------- | ---------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| AppShell、PageHeader、Conversation布局 | 无独立材质/阴影，背景由应用Provider负责                                                              | 无装饰跟随光；内部Button/链接各自拥有焦点                                                                          |
| Sidebar.Panel                          | 固定导航默认沿背景与结构分隔，不铺第二块玻璃；窄屏Drawer沿既有Panel/lg                               | Item是实际动作，接共享动作光标与键盘focus；静态品牌/分组标题不交互                                                 |
| Message根、正文、操作布局              | 默认无表面，Markdown只排版；用户请求可通过Message.Content的明确bubble预设采用中性control Glass/sm    | 复制/重试Button各自反馈；不把整条消息变成可点击Card，正文不跟随hover发光                                           |
| PromptInput                            | 根是唯一真实输入表面，controlMaterial Glass/sm；内部textarea control透明，附件/toolbar布局不重画外壳 | 根使用within输入焦点增强同一轮廓；textarea保留真实编辑焦点，发送/停止Button独立。仅实际输入表面响应已有input跟随光 |
| ModelSelector触发器                    | 沿Combobox.Control的Glass/sm或显式Flat/none，不再外包Card                                            | open/query/键盘焦点来自Combobox；Content沿既有浮层默认，不复制光圈                                                 |
| ToolCall、Plan                         | Accordion plain为默认，摘要/输入/输出不各自加材质；独立嵌入可显式指定根材质                          | Trigger拥有展开焦点与状态，静态输出不交互；失败内容组合Alert，不再套一层错误Card                                   |
| ToolConfirmation、Question             | 组布局无额外玻璃，影响摘要复用Alert；字段用既有输入表面                                              | Form/Field拥有字段错误；Accept/Reject/Submit使用Button，不给静态说明加点击光                                       |
| Sources                                | 列表与片段无材质，Citation/Popup预览沿既有中性Panel与默认阴影                                        | Citation触发/链接保留原语义，预览不另放Card造成双层Panel                                                           |
| Artifact                               | Inspector中无额外Card表面；独立卡片用一次Card默认Panel/md，源码区沿CodeBlock自己的表面               | Tabs/Select/Button保留各自反馈；预览内容不统一裁切焦点，不运行生成代码                                             |
| FilterBar、DataTable结构               | toolbar/filter布局无材质；Table真实容器拥有Panel/sm，嵌入已有面板时显式plain                         | 排序/选择/分页都沿现有控件；不能让DataTable再套一个材质Table导致双阴影                                             |
| Inspector与设置                        | Inspector使用应用中性面板边界；窄屏Drawer与Settings Dialog沿现有Panel/lg                             | 只有标题栏与真实动作有focus；Dialog/Drawer自身关闭跟随光，内部控件独立响应                                         |

`Message.Content`的bubble是明确内容预设，不根据`role`隐式改变颜色、材质或消息语义；最小文档默认仍为plain。Pro的`material`只放在上述真实表面拥有者，不给Header、Title、Description、Actions等每个部件机械增加。所有Button/输入/浮层继续沿公共配方，className只负责应用几何，不在demo覆盖默认字体、圆角或颜色来伪装组件完成。

### 留在应用的组合

`AgentWorkspace`、`AgentRunView`、任务列表、子 Agent 列表、ContextPanel、权限选择、工作区切换、SettingsDialog、GlobalSearch、通知页和项目表单首版都是应用模块。它们可以直接组合上述 Pro 与原子，不需要每个区域新造一个 Pro。

`AgentRun` 若在多个宿主出现相同运行摘要再评估；只为一个 demo 提供“所有消息+计划+工具+任务+取消”的大组件，会把不相关数据模型锁进包。`Reasoning`、`SuggestionList`、`SettingsPanel` 等原路线图候选不因此宣布取消；在真实第二种调用和独立交互增值出现时再开工。`MessageBranch`、`UsagePanel`、`TaskQueue` 等不能用假计费、假分支、假队列来证明需求。

### 原子缺口

首条路径不需要新增原子组件，但存在一处必须处理的组合缺口：现有 Textarea 总是绘制自己的 Glass/Flat 表面，直接嵌进有完整表面的 PromptInput 会形成双层材质。A 批提取现有 Textarea 的 Field/native textarea、ref、值与自动高度逻辑为包内 `components/shared/textarea-control.tsx`，公开 Textarea 仍组合它并绘制现有表面；PromptInput 复用同一 control，由自己的唯一输入表面绘制材质与焦点。该 helper 不成为新公开组件，不添加另一套自动高度或输入行为，也不接发送/runtime；registry 必须纳入它。普通 Textarea 的 API、视觉与表单行为不变。

面板首版用明确尺寸及折叠，不依赖 Resizable；长会话先使用演示规模与真实原生滚动，不先造 VirtualList。Mention、Kbd、Timeline 均不阻塞首版：资料选择用 Popup/Combobox，快捷键文字用语义文本，运行步骤用 Plan。真正引入大历史、拖动或行内提及后，单独验证内核与 API。

## 状态合同：展示状态不是运行协议

公共 Pro 不依赖本节的 demo 业务类型。下面是应用内部的最小模型：用联合类型表达有效状态，消息中的对象仅保存 ID 引用。

```ts
type TaskId = string;
type RunId = string;
type MessageId = string;
type ArtifactId = string;

type MessagePart =
  | { type: "text"; id: string; text: string }
  | { type: "attachments"; id: string; attachmentIds: string[] }
  | { type: "tool"; id: string; toolCallId: string }
  | { type: "artifact"; id: string; artifactId: ArtifactId; revisionId: string }
  | { type: "sources"; id: string; sourceIds: string[] }
  | { type: "question"; id: string; questionId: string }
  | { type: "confirmation"; id: string; confirmationId: string };

type RunState =
  | { phase: "running"; runId: RunId; attemptId: string }
  | { phase: "waiting"; runId: RunId; request: WaitRequest }
  | { phase: "completed"; runId: RunId }
  | { phase: "failed"; runId: RunId; attemptId: string; failedStepId: string; error: DemoError }
  | { phase: "cancelled"; runId: RunId };

type WaitRequest =
  | { kind: "question"; requestId: string; questionId: string }
  | { kind: "confirmation"; requestId: string; confirmationId: string };

type InspectorTarget =
  | { kind: "closed" }
  | { kind: "file"; fileId: string }
  | { kind: "change"; changeId: string }
  | { kind: "artifact"; artifactId: ArtifactId; revisionId: string }
  | { kind: "source"; sourceId: string; fromMessageId: MessageId };

type AttachmentState =
  | { phase: "reading"; id: string; file: File }
  | { phase: "ready"; id: string; file: File; previewUrl?: string }
  | { phase: "rejected"; id: string; file: File; reason: string };

type AttachmentRecord = {
  id: string;
  owner: { kind: "draft"; draftId: string } | { kind: "message"; messageId: MessageId };
  state: AttachmentState;
};

type Task = {
  id: TaskId;
  workspaceId: string;
  title: string;
  messageIds: MessageId[];
  runIds: RunId[];
  draft: PromptDraft;
  config: TaskConfig;
};

type AgentSnapshot = {
  tasks: Record<TaskId, Task>;
  messages: Record<MessageId, AgentMessage>;
  attachments: Record<string, AttachmentRecord>;
  runs: Record<RunId, AgentRunRecord>;
  tools: Record<string, ToolCallRecord>;
  artifacts: Record<ArtifactId, ArtifactRecord>;
  sources: Record<string, SourceRecord>;
  files: Record<string, FileRecord>;
  changes: Record<string, ChangeRecord>;
  questions: Record<string, QuestionRecord>;
  confirmations: Record<string, ConfirmationRecord>;
};
```

`AgentMessage` 持 role、创建时间、稳定 parts 和所属 run；不把完整 artifact 正文嵌入 MessagePart。`ArtifactRecord` 拥有 revision 集合，每个 revision 拥有内容和文件类型；`ChangeRecord` 引用前后文件快照或 patch。Sources 的正文片段由来源记录拥有。消息卡和 Inspector 读同一对象，切版本不产生副本或覆盖最新版本。

`PromptDraft` 只有 text、附件 ID 与所选 context IDs；模型与权限在 TaskConfig，发送时快照到 run。新任务页的草稿以 workspaceId 存储，首次发送迁移到新 task，不复制两份持续同步。发送被接受后，在一次session更新中把附件owner从draft迁为用户message，并写入attachments part；清空新草稿只清引用，不释放已发消息的URL。一个附件记录只有一个owner，预览始终读同一条记录；删除草稿附件、所属消息或任务才释放其URL。运行停止不删除用户消息，也不回收它的附件。每个任务最多一个非终态 run；不同任务可独立运行。输入中的下一条草稿不会自动排队，也不会在完成时无提示提交。

### 状态所有权

| 值                                                | 唯一拥有者                      | 读取与变更方式                                                 |
| ------------------------------------------------- | ------------------------------- | -------------------------------------------------------------- |
| 工作区/任务地址、Dashboard 页面和可分享筛选       | app Router                      | route params/search schema 解析，feature 接到明确 ID/值        |
| 任务、消息、工具、计划、产物、配置与草稿          | agent session store             | reducer 更新，selector 派生，不在每个 view-model 复制          |
| 当前检查对象、设置/搜索是否打开                   | AgentRoute 局部 UI state        | 向 Conversation/Inspector 传目标与回调；不是消息数据           |
| run cursor、定时器、pending question/confirmation | demo runtime 的 per-task handle | 只通过 runtime 合同推进，不放 React state 或 Pro               |
| textarea 高度、IME、键盘发送                      | PromptInput                     | 原生事件与 ref；text 受控时不镜像第二份值                      |
| 模型查询/选择/展开                                | ModelSelector 内的 Combobox     | value 受控，open/query 沿用内核，不自建同步 effect             |
| 跟随底部、历史锚点、未读视口状态                  | Conversation                    | DOM ref 与可见范围；业务只给 message key 与加载完成信号        |
| Sidebar mode/open                                 | Sidebar Root（demo可受控）      | Context 分发同一个状态；Panel/Trigger 不各自保存               |
| 外观设置                                          | app appearance owner            | 独立访问本地偏好；嵌入时父页面消息覆盖，仅这一份 Provider 输入 |
| Dashboard 项目事实数据                            | dashboard model/store           | 创建/更新命令；页面的筛选与表单草稿各有局部 owner              |

任务/消息及本地文件不落 localStorage，不在 URL 放用户文本或附件。首版页面刷新恢复预置演示，而非假装有会话云保存。只有外观、输入快捷键和演示速度是持久偏好，读取失败回默认，不让演示因存储权限失败而不能打开。界面固定说明“本地演示，刷新恢复示例”。

## 一套一致的公开组合

Sidebar Root 是状态分发边界，可包住整个壳；Panel 拥有桌面侧栏与窄屏 Drawer，Trigger 可以出现在页头。AppShell 只提供布局槽。下面展示两种滚动方式，不省略业务差异。

```tsx
import { AppShell } from "@lorelum/lumen-ui/pro/app-shell";
import { Sidebar } from "@lorelum/lumen-ui/pro/sidebar";
import { PageHeader } from "@lorelum/lumen-ui/pro/page-header";

export function AgentLayout({ navigation, title, actions, conversation, composer, inspector }) {
  return (
    <Sidebar defaultMode="expanded">
      <AppShell>
        <AppShell.Navigation>
          <Sidebar.Panel>{navigation}</Sidebar.Panel>
        </AppShell.Navigation>
        <AppShell.Header>
          <PageHeader>
            <Sidebar.Trigger aria-label="切换任务导航" />
            <PageHeader.Title>{title}</PageHeader.Title>
            <PageHeader.Actions>{actions}</PageHeader.Actions>
          </PageHeader>
        </AppShell.Header>
        <AppShell.Main scroll="panels">
          <div className="flex min-h-0 min-w-0 flex-1 flex-col">
            {conversation}
            {composer}
          </div>
          {inspector}
        </AppShell.Main>
      </AppShell>
    </Sidebar>
  );
}

export function DashboardLayout({ navigation, header, children }) {
  return (
    <Sidebar defaultMode="expanded">
      <AppShell>
        <AppShell.Navigation>
          <Sidebar.Panel>{navigation}</Sidebar.Panel>
        </AppShell.Navigation>
        <AppShell.Header>{header}</AppShell.Header>
        <AppShell.Main scroll="body">{children}</AppShell.Main>
      </AppShell>
    </Sidebar>
  );
}
```

上例省略 ReactNode 参数类型与真实 feature 导入，不是最终源文件。布局 class 只描述几何；组件的颜色、材质与字体不能由应用覆盖。Sidebar.Panel 的宽度、断点、可见性与 Drawer 由 Sidebar 统一拥有，AppShell 的 grid 使用 `auto minmax(0,1fr)` 跟随真实导航宽度；不让两个组件各保存 collapsed 状态。

AppShell.Main 的 `scroll="body"` 创建唯一 main 滚动；`panels` 只裁切并要求 children 明确创建滚动区。AppShell.Aside 是静态布局槽，不持有 InspectorTarget；窄屏 Drawer 在应用 Inspector 组合里负责。Sidebar.Item 接受原生 anchor 与 `render`，`active` 只表达活动页，Router 的 Link 由应用注入。Sidebar 的组展开交给 Accordion；不能因为导航组件出现就重做菜单和键盘引擎。

输入/消息的最小完整示例应能独立演示，下面没有 runtime 或业务 SDK。Pro 不知道 `messages` 的存储方式。

```tsx
import { useState } from "react";
import { Conversation } from "@lorelum/lumen-ui/pro/conversation";
import { Message } from "@lorelum/lumen-ui/pro/message";
import { PromptInput } from "@lorelum/lumen-ui/pro/prompt-input";

export function ConversationExample() {
  const [text, setText] = useState("");
  const [messages, setMessages] = useState<
    Array<{
      id: string;
      role: "user" | "assistant";
      text: string;
    }>
  >([{ id: "intro", role: "assistant", text: "可以先提供需要整理的资料。" }]);
  function submit() {
    const value = text.trim();
    if (!value) return;
    setMessages((items) => [...items, { id: crypto.randomUUID(), role: "user", text: value }]);
    setText("");
  }
  return (
    <div className="flex h-[420px] w-full max-w-xl flex-col">
      <Conversation aria-label="演示会话">
        <Conversation.Viewport>
          <Conversation.Content>
            {messages.map((message) => (
              <Message key={message.id} id={message.id} role={message.role}>
                <Message.Header>
                  <Message.Author>{message.role === "user" ? "你" : "助手"}</Message.Author>
                </Message.Header>
                <Message.Content>{message.text}</Message.Content>
              </Message>
            ))}
          </Conversation.Content>
        </Conversation.Viewport>
        <Conversation.ScrollToBottom />
      </Conversation>
      <PromptInput text={text} onTextChange={setText} onSubmit={submit}>
        <PromptInput.Textarea aria-label="消息" placeholder="输入消息…" />
        <PromptInput.Toolbar>
          <PromptInput.Actions>
            <PromptInput.Submit disabled={!text.trim()}>发送</PromptInput.Submit>
          </PromptInput.Actions>
        </PromptInput.Toolbar>
      </PromptInput>
    </div>
  );
}
```

这里展示拟议公开调用关系，正式文档示例必须作为真实 TSX 通过类型与交互检查，不能以设计草案代替验证。

`PromptInput.onSubmit` 只通知一次用户动作；应用成功接受请求后清草稿，失败保留。`Submit` 的 keyboard/click 经过同一提交函数；`Stop` 是独立部件，接 `onClick`，不会假装 submit 状态取反。`PromptInput.Textarea` 继续保留 rows、placeholder、required、disabled、readOnly、name 与真实 ref/事件语义。当前 Textarea 的原生 maxLength 仍是硬输入限制；产品里的长度提示沿用既有 `Field.validate` + `validationMode="onChange"` 的软校验，不传maxLength、不截断输入，超长保留草稿并显示内联错误。参数文档分别解释两种口径，不能将业务软限制偷换成原生截断。停止、加载中、附件处理中通过应用明确组合，不能让组件凭 text 是否变化推断 run 状态。

工具与确认组合保持不同生命周期，确认不是 ToolCall 内部的执行策略。

```tsx
<ToolCall state={tool.state} defaultExpanded={tool.state === "failed"}>
  <ToolCall.Summary title="发送上线简报" />
  <ToolCall.Input>
    <CodeBlock code={tool.displayInput} language="json" />
  </ToolCall.Input>
  <ToolCall.Output>
    <ToolConfirmation state={confirmation.state}>
      <ToolConfirmation.Summary>将简报发送给外部评审目标</ToolConfirmation.Summary>
      <ToolConfirmation.Details>{confirmation.displayTarget}</ToolConfirmation.Details>
      <ToolConfirmation.Actions>
        <ToolConfirmation.Reject onClick={() => decide(confirmation.id, "reject")}>
          拒绝
        </ToolConfirmation.Reject>
        <ToolConfirmation.Accept onClick={() => decide(confirmation.id, "accept")}>
          允许此次模拟发送
        </ToolConfirmation.Accept>
      </ToolConfirmation.Actions>
    </ToolConfirmation>
  </ToolCall.Output>
</ToolCall>
```

应用从 `{phase:"waiting"}` 切为 `{phase:"submitting"}`，最后切为 accepted/rejected/failed；组件只根据给定状态禁用动作和显示反馈。`ToolCall.state` 与 `ToolConfirmation.state` 含义不同：前者是工具执行，后者是决定提交，不能合并成一个 `loading`。

## 应用目录与依赖方向

同一 playground 共享构建、依赖和外观接入；两个 demo 的领域状态与页面各自独立。无需复制 Provider、iframe bridge 与主题工具栏，也不能共享一个包含所有 demo 条件分支的大 App。

```text
apps/playground/src/
  main.tsx                         # mount，只有应用入口副作用
  app/
    App.tsx                        # 接收mountDemo依赖、装配Provider与RouterProvider
    router.tsx                     # 两demo route tree与hash history
    routes/
      AgentRoute.tsx               # 解析workspace/task，组合feature公开入口
      DashboardRoute.tsx           # 页面参数与dashboard依赖组装
    appearance/
      use-appearance.ts            # 独立偏好/iframe输入唯一owner
      iframe-bridge.ts             # ready、origin/source/type检查与cleanup
    views/
      DemoToolbar.tsx              # demo选择、独立外观入口、reset
      DemoNotFound.tsx
  features/
    agent/
      index.ts                     # 供app使用的稳定入口，纯barrel
      model/
        task.ts                    # Task、MessagePart、RunState、target联合
        session.ts                 # createAgentSession、reducer、snapshot、selectors
        commands.ts                # submitPrompt/answer/decide/retry/delete规则
        draft.ts                   # 草稿与附件对象生命周期
      runtime/
        contract.ts                # DemoRuntime、RunHandle、RunEvent
        create-demo-runtime.ts     # per-task handles、scheduler、waiting continuation
        play-scenario.ts           # 读取脚本，应用取消/暂停/重试
      scenarios/
        index.ts                   # 具名场景目录，不注册任意插件
        launch-brief.ts
        document-revision.ts
        code-check.ts
        needs-input.ts
        external-confirmation.ts
        recoverable-failure.ts
        fixtures/                  # 虚构文件、来源、patch、图像静态资产
      view-models/
        use-task-session.ts        # 订阅当前任务select结果与commands
        use-task-navigation.ts     # workspace任务分组/搜索输入结果
        use-task-draft.ts          # current draft、附件导入、发送入口
        use-task-inspector.ts      # target选择、引用与文件定位
      views/
        AgentDemo.tsx              # 页面装配，不持所有领域状态
        navigation/TaskNavigation.tsx
        conversation/TaskConversation.tsx
        conversation/MessageParts.tsx
        conversation/RunSummary.tsx
        composer/TaskComposer.tsx
        inspector/TaskInspector.tsx
        inspector/FileBrowser.tsx   # Pierre trees适配与只读文件内容
        inspector/ChangePreview.tsx # Pierre diffs适配
        settings/AgentSettingsDialog.tsx
        controls/ScenarioControls.tsx
    dashboard/
      index.ts
      model/
        project.ts                 # 项目规则保留，任务/成员按独立含义分文件
        dashboard-session.ts       # 项目/任务事实与commands
        demo-data.ts               # 纯初始数据
        project-query.ts           # search/filter/sort/page纯派生
      view-models/
        use-project-list.ts
        use-project-editor.ts
        use-overview.ts
      views/
        DashboardDemo.tsx
        DashboardNavigation.tsx
        overview/OverviewPage.tsx
        overview/MetricCards.tsx
        overview/ActivityChart.tsx
        overview/TaskList.tsx
        projects/ProjectsPage.tsx
        projects/ProjectTable.tsx
        projects/ProjectDialog.tsx
        projects/ProjectDetails.tsx
        members/MembersPage.tsx
packages/ui/src/
  pro/
    app-shell.tsx
    sidebar.tsx
    sidebar/                       # 仅出现独立职责才拆context/panel/trigger
    conversation.tsx
    conversation/scroll-anchor.ts
    message.tsx
    prompt-input.tsx
    prompt-input/use-submit.ts
    model-selector.tsx
    tool-call.tsx
    sources.tsx
    artifact.tsx
    ...                            # 按已交付批次增加，不建空目录
apps/site/src/examples/pro/
  conversation/basic.tsx
  prompt-input/controlled.tsx
  tool-call/confirmation.tsx
  ...                              # 每份都是完整可运行源代码
```

`app` 可以依赖 feature 公开入口；feature views 可依赖自身 view-models、model、Pro/原子；view-models 可依赖自身 model/runtime 合同；model 与 runtime 不导入 React 组件、Router 或 site。agent 与 dashboard 不跨 feature 内部 import。共享组件只在 `packages/ui`，共同的演示宿主设置只在 app；不要创建一个无语义的 `shared` 目录吸收任意业务函数。

不要求所有函数各成文件。目录表达已出现的职责；没有独立规则的 wrapper 不留。`AgentDemo` 可以读几个窄接口组合页面，不能新增一个返回几十个 setter 的 `useAgent`；`use-task-session` 只返回当前任务展示快照与运行命令，不带路由、Inspector、外观、搜索或设置状态。

## 路由与宿主入口

playground 采用 TanStack Router 的手写 route tree + hash history。理由是有工作区、任务深链、Dashboard 页面和筛选的真实路由需求；小 route tree 无需文件路由生成器。hash history 避免为静态独立 demo 增加服务端 rewrite，也便于文档站 iframe 入口复用；这是路由实现选择，不成为 Pro 依赖。

```text
/examples/agent/?embed=1#/w/northstar/new
/examples/agent/#/w/northstar/tasks/launch-brief
/examples/dashboard/#/overview
/examples/dashboard/#/projects?q=launch&status=active
/examples/dashboard/#/members
```

部署外层的 `/examples/agent/`、`/examples/dashboard/` 是入口选择，不同时再在 hash 放重复 demo 前缀。`router.tsx` 用入口传入的 demo kind 创建对应 route tree，feature 不解析 `window.location`。独立 playground 根入口可用 `/` 显示两 demo 选择，导航到相应入口；站点已有 Dashboard URL 保持。Dashboard 旧 `#projects/#members` 迁移为标准 route 路径时只在路由入口一次解析重定向，不让两个页面解析器长期并存。

URL 保存任务 ID、工作区、Dashboard 页与可分享筛选；不保存输入草稿、modal open、模型临时搜索或完整 Inspector 数据。Inspector target 首版是任务页局部状态；切任务前记住该任务 target，返回时恢复。无效 taskId 显示“任务不存在或演示已重置”与“新任务/返回工作区”，不能直接丢到没有说明的空会话。

## 模拟 runtime、取消与清理

模拟 runtime 是确定性的场景播放器，专属应用内部。它不成为组件库的“Agent 协议”，不增加 DB、event bus、DI 容器或后端。timer 与事件游标集中在 per-task handle；React 订阅快照但不自己用若干 effect 编排剧本。

```ts
type RunInput = {
  taskId: TaskId;
  runId: RunId;
  scenarioId: string;
  prompt: string;
  contextIds: readonly string[];
  config: TaskConfig;
  execution:
    | { kind: "fresh"; attemptId: string }
    | {
        kind: "resume";
        attemptId: string;
        resumeAtStepId: string;
        completedStepIds: readonly string[];
        retainedResourceIds: readonly string[];
      };
};
type PlaybackSnapshot = {
  mode: "playing" | "paused" | "waiting" | "finished";
  speed: number;
  stepId: string;
};
type RunReply =
  | { kind: "answer"; requestId: string; values: Record<string, string | string[]> }
  | { kind: "decision"; requestId: string; value: "accept" | "reject" };
type RunEvent =
  | { type: "part.append"; messageId: MessageId; part: MessagePart }
  | { type: "text.delta"; messageId: MessageId; partId: string; delta: string }
  | { type: "tool.changed"; tool: ToolCallRecord }
  | { type: "artifact.created"; artifact: ArtifactRecord }
  | { type: "playback.changed"; playback: PlaybackSnapshot }
  | { type: "waiting"; request: WaitRequest }
  | { type: "terminal"; state: Extract<RunState, { phase: "completed" | "failed" | "cancelled" }> };
type DemoError = { code: "fixture-read" | "invalid-reply"; message: string; stepId: string };
interface RunHandle {
  pause(): void;
  resume(): void;
  setSpeed(speed: number): void;
  respond(reply: RunReply): Promise<void>;
  cancel(): Promise<void>;
  readonly finished: Promise<void>;
}
interface DemoRuntime {
  start(input: RunInput, emit: (event: RunEvent) => void): RunHandle;
  setSpeed(speed: number): void;
  dispose(): Promise<void>;
}

type AgentSession = {
  getSnapshot(): AgentSnapshot;
  subscribe(listener: () => void): () => void;
  submitPrompt(taskId: TaskId): Promise<void>;
  answer(
    taskId: TaskId,
    requestId: string,
    values: Record<string, string | string[]>,
  ): Promise<void>;
  decide(taskId: TaskId, requestId: string, decision: "accept" | "reject"): Promise<void>;
  stop(taskId: TaskId): Promise<void>;
  pause(taskId: TaskId): void;
  resume(taskId: TaskId): void;
  setPlaybackSpeed(speed: number): void;
  retryStep(taskId: TaskId, runId: RunId): Promise<void>;
  dispose(): Promise<void>;
};
function createDemoRuntime(options: { speed: number }): DemoRuntime;
function createAgentSession(deps: { runtime: DemoRuntime; initial: AgentSnapshot }): AgentSession;
```

`RunEvent` 草案省略初始化 message、plan/source/file 事件；正式实现按实际字段补齐具名事件，不改成任意字符串与 `unknown payload` 总线。所有事件都局限在所属 session 与 run，store 在接受时核对 task/run 身份及非终态，取消/重试后的旧 handle 不得继续写入。

一次发送的调用链：

1. `TaskComposer` 经 `use-task-draft.submit` 调 `session.submitPrompt(taskId)`。session 读取同一份 draft/config，校验文字/可用附件、同任务无 active run、附件 reading 未结束；失败保留草稿并返回内联错误。
2. session 创建 run/message 与配置快照，随后调用注入的 `runtime.start(input, emit)`，按 taskId 持有 handle。runtime 接受成功后清除已提交草稿；下一条输入写回独立的新 draft。
3. scenario 提供固定、可复位的步骤、文本片段与资源 ID；`play-scenario` 按顺序发 typed events。reducer 合并同一 part 的累计文本，只更新受影响对象；`TaskConversation` selector 读取并渲染对应 Pro。
4. 点击 artifact message 时，仅传 `{kind:"artifact", artifactId, revisionId}` 给 Inspector owner；Inspector 从 session selector 取正文。复制/下载也读取同一 revision，不另维护 content state。
5. question/confirmation 事件令同一 run 进入 waiting，scheduler 不再排后续事件。session.answer/decide 检查 request ID 与有效状态，设置 submitting 后调用 handle.respond；reply 成功才推进。失败保留请求和草稿，允许重试，不创建第二次外部动作。
6. terminal 完成后 session 移除活动 handle，并保留 run 历史。`retryStep` 读取失败run的场景checkpoint，构造 `execution.kind="resume"`，明确传入失败stepId、已完成step IDs及保留的resource IDs；新建attempt ID与handle，只重放失败步骤及后续，已经完成的工具与产物不重复添加。`AgentRunRecord`持有attempt记录，工具结果按attempt归属，旧attempt可以回看；失败步骤只允许引用先前成功产物，不重复创建同ID对象。

停止沿 `TaskComposer.Stop → session.stop(taskId) → handle.cancel()`。cancel 清 timer、使 pending continuation 失效并发唯一 cancelled terminal，Promise 在清理后 resolve；session 等该确认后标停止。已到达的部分文本与资源保留，没有到达的 artifact 不凭空出现。

演示控制沿 `ScenarioControls → session.pause/resume(taskId) → handle.pause/resume()`。runtime是PlaybackSnapshot的唯一转换者，每次变化发出`playback.changed`，session记录该不可变快照，页头和控制器都从同一run快照读取，不能各持isPaused。pause清当前timer并保存剩余延迟/游标，resume从同一游标继续；等待问题的run仍保持waiting，不会绕过答复。终态mode为finished，Pause/Resume禁用。

速度偏好属于app设置，`session.setPlaybackSpeed(speed)`调用`runtime.setSpeed(speed)`，后者将有效正数作为下次start的默认值，并调用所有活动handle的setSpeed；每个handle按新速度重算剩余延迟并发同一种快照事件，暂停时只更新速度不恢复。设置界面显示全局默认速度，当前run显示runtime返回的实际速度。模式和速度不从消息文本或运行耗时推断。

切换任务只取消旧 view 的订阅，不 dispose session/runtime；新路由订阅另一 task，原任务继续并更新导航状态。任务删除先 await stop(taskId)，再删除所属记录并释放附件 URL；不影响别的任务。重置演示与页面卸载 await/触发 session.dispose：取消全部 handle、清 timer、移除订阅并 revoke object URLs。React StrictMode 创建/cleanup 要对称；不能因为 effect 重跑启动两次演示。

本地附件的 `reading` 是读取预览元数据的真实状态，发送在本批 reading 完成前禁用；不会显示“上传中”。删除 reading 附件使该读取结果失效，完成后不能回填已经删除的项目。读取失败只影响该附件；文本与其他 ready 附件保留。文件预览URL由session附件记录拥有，draft模块负责创建与所有权移交；Attachment只读数据，不创建或释放URL。清草稿不能提前释放消息正在展示的资源。

## 维护演练

| 变化                         | 应修改位置                                                                              | 不应跟着改的位置                                                     |
| ---------------------------- | --------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| 把模拟换成真实服务           | runtime contract 实现与app组装；服务数据转换在运行边界，取消/确认按真实能力修订产品行为 | Pro、Sidebar、Inspector布局；不把网络请求塞进 Message                |
| 新增一种“表格结果”消息 part  | agent model union、事件转换与 MessageParts renderer；复用 Table，必要时补场景           | Conversation 滚动、PromptInput、任务导航；不在巨型switch遍历所有页面 |
| 把任务列表导航换成按项目分组 | use-task-navigation、TaskNavigation，可能增加明确route param                            | run state、Message、Sidebar行为内核                                  |
| 修改产物格式/下载规则        | ArtifactRecord及创建事件转换、Inspector内容renderer与下载函数                           | 消息正文、Sources、模型选择；消息继续引用ID                          |
| 修改Dashboard“已完成”规则    | project model 的 command，列表/概览读同一派生函数                                       | Pro DataTable、路由、详情表单各自重写规则                            |

真实服务替换是新的实现阶段，并不由这张演练表授权。这里只验证当前边界没有把 SDK、脚本和业务状态混入 Pro。
