# PromptInput：面向 Agent 的任务输入

本文面向组件维护者，定义重设计的产品行为、组合 API、实现边界与验收。源码、演示与安装产物按本设计的同一行为边界交付。

PromptInput 应提供一个能持续工作的任务输入面板：用户写多行任务，带入附件和上下文，分别选择模型、推理档位与权限，然后发送；Agent 工作时仍可整理下一条输入，明确选择排队，或停止当前任务。输入面板不承担模型调用、上传服务、权限执行或任务调度。

采用一层输入表面、内容优先的附件条和低强调工具栏。ModelSelector 是独立 Pro 组件，由调用方放入工具栏；模型弹层内部的结构与能力见同目录的 ModelSelector 方案，本方案不复制其模型数据协议或实现。

## 从源码能确认的问题

| 证据                                           | 已有行为                                                                                        | 对真实使用的影响                                                                                                               |
| ---------------------------------------------- | ----------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `packages/ui/src/pro/prompt-input.tsx` 的 Root | 只有 `disabled`，原生 form 的提交仅按这个值放行                                                 | 是否可发送、运行时能否排队与按钮显示没有共同判定位置                                                                           |
| 同文件的 Textarea                              | 有自适应、IME 保护、Enter 提交和 Shift + Enter 换行；通过查找第一个 submit 按钮决定发送         | 没有 submit 按钮时仍执行 `requestSubmit()`；隐藏发送按钮并不能关闭键盘提交                                                     |
| `AgentComposer.tsx`                            | 运行时用 Stop 替换 Submit，Textarea 保持可写                                                    | 用户写完下一条后没有可执行的发送动作；按 Enter 进入 `onSend` 后，被 `useAgentConversation.send()` 的 `generating` 判断静默拒绝 |
| `AgentComposer.tsx`                            | 每个调用方自行写隐藏文件 input、选择按钮和文件列表；只接 picker                                 | 没有一致的粘贴、拖入入口，也没有准备中或失败时的发送条件                                                                       |
| `AgentComposer.tsx` 与 `model/models.ts`       | 工具栏只有模型；模型数据只有名字、描述与能力字符串                                              | 没有独立推理档位和权限选择，不能表达模型间不同的可配置项                                                                       |
| `useAgentConversation.ts`                      | 草稿、File、定时模拟回复由应用 hook 持有；发送后清空，停止只清定时器                            | 状态归属正确，应该扩展这个局部示例，而非把 runtime 搬进组件库                                                                  |
| `shared/textarea-control.tsx`                  | 原生 textarea 经 Field.Control 接入；已有受控/非受控、宽度变化自适应、reset、高度上限和原生滚动 | 不需要富文本编辑器或第二套自适应内核                                                                                           |
| `components/attachment.tsx`                    | 已有 ready/uploading/complete/error、进度、预览、移除及多种展示形态                             | 应组合真实附件能力，不重新实现上传卡片，也不把所有内容变成标签                                                                 |
| `prompt-input.mdx`                             | 有基本、受控、附件、状态示例，但运行示例只有定时器与按钮互换                                    | 缺少用户最需要的运行中编辑、排队、停止后草稿、附件失败和配置变化路径                                                           |

用户提供的参考图显示了可增长的多行输入、上方图片附件，以及并列的模型、推理档位、权限入口。采用这些信息层级；图中的模型名称、档位集合、语音、快捷模式或其他图标不自动成为本组件的固定功能。

## 正常使用路径

### 写任务并发送

空白输入区显示简短任务提示，真实 label 可为屏幕阅读器隐藏；placeholder 不代替 label。默认两行起步，随输入增加到既有 `20rem` 上限，再由原生 textarea 滚动。用户可拖入或粘贴附件，也可点添加附件；上下文入口独立打开调用方已有的文件、选区或资料选择器。

附件在文字上方呈现一条可横向滚动的资源带。图片展示小缩略图和可访问名称，普通文件展示文件图标、名称与准备状态；移除操作一直可定位。文件不是能力标签，不把模型、权限、token 数量与附件混成一排 chip。资源多时资源带滚动，输入与发送动作保持可见。

底栏保留独立的模型、推理档位和权限入口。模型切换使用 ModelSelector；推理档位与权限各自使用 Dropdown.RadioGroup；表单型消费方也可以组合 Select。模型不提供推理选项时不显示档位选择器，不显示一个无法生效的 Medium。界面将选定值用于下一次发送，发送时由应用形成包含文本、附件、上下文与配置的快照。

发送按钮与 Enter 使用同一提交判定。应用接受快照后，才清掉对应草稿和附件；失败时保留输入并给出就地错误。发送不自动改变模型或权限。

### Agent 运行时继续写

运行不等于整个输入区 disabled。用户继续编辑下一条输入，添加附件和调整下一条的配置；已运行任务使用原快照。Stop 始终位于动作区末端，固定位置，不能被附件错误、空草稿或发送准备状态禁用。

调用方支持排队时，通过 `allowQueue` 明确启用。此时另一个 Submit 按钮显示“加入队列”，图标与可访问名称均与发送区分；Enter 的含义同步变为排队。Stop 和排队可并列，不能把同一个按钮在用户输入后从 Stop 偷换成发送。

调用方不支持排队时，运行期间只显示 Stop。提示为“可以继续输入，任务结束后发送”；普通 Enter 换行，不调用发送回调。组件不能假装接受消息，应用也不能用静默 return 充当交互。

示例中的待发队列使用局部数组保存快照，在输入区上方以紧凑行展示顺序、任务首行和“编辑 / 移除”操作；只有存在队列才出现。自然完成后发送下一条。点击 Stop 表示暂停推进：保留待发项和当前草稿，不立刻启动下一条；用户可显式继续待发任务。队列不持久化，不新增后台 worker、业务 store 或调度框架。通用组件仅发出 `queue` 意图，宿主可接自己的队列实现。

### 附件或提交失败

文件入口只交付原始 `File[]`。应用根据实际模型能力和自身策略决定接受哪些文件、是否上传以及是否能发送，Attachment 展示对应状态。`accept` 是文件选择器提示，不是校验保证；拖入和粘贴同样进入应用校验。不因选择模型变化而删除附件。

准备中显示真实进度或未定进度；准备失败保留文件及错误，提供重试或移除。存在尚未就绪或失败的必需附件时，应用设置 `submitDisabled`，文本仍可编辑，Stop 仍可用。应用可以选择“失败附件移除后发送”，不能悄悄忽略文件后发出另一条任务。

提交接受过程异步时设置 `submitting`，防止对同一个待接受快照重复提交。接受期间继续编辑的内容属于新草稿：完成时只清理被接受的版本，不清空后来写的文字或新增附件。组件不管理这个业务版本，也不捕获 Promise 后自行猜测成功。

## 状态、事件与优先关系

分开三个事实：`runState` 是当前任务是否运行；`submitting` 是当前输入是否正在被应用接受；`submitDisabled` 是该输入是否满足应用发送条件。不能合成一个 loading，更不能把 generating 传给 Root.disabled。

| 条件                               | 文本、附件入口                 | Submit / Enter            | Stop                         |
| ---------------------------------- | ------------------------------ | ------------------------- | ---------------------------- |
| Root.disabled                      | 输入和内置附件入口禁用         | 禁用，不发出意图          | 禁用                         |
| Root.readOnly                      | 可选中复制，不编辑、不接收附件 | 禁用                      | 若正在运行仍可停止           |
| idle，可提交                       | 可编辑                         | `send`                    | 不渲染                       |
| idle，空白或附件未就绪             | 可编辑                         | 禁用；Enter 不提交        | 不渲染                       |
| running，allowQueue=false          | 可编辑                         | Submit 不渲染；Enter 换行 | 可用                         |
| running，allowQueue=true，可提交   | 可编辑                         | `queue`                   | 可用                         |
| running，allowQueue=true，不可提交 | 可编辑                         | 禁用                      | 可用                         |
| stopping                           | 可编辑                         | 禁用，等待停止结果        | 显示“正在停止”，禁用重复停止 |
| submitting                         | 可继续编辑新草稿               | 显示接受中，禁用重复提交  | 如有运行任务仍可用           |

同一条件叠加时，Root.disabled 最高；readOnly 限制编辑和提交；submitting、submitDisabled 限制提交；runState 决定 send/queue/不可提交。Stop 只受 Root.disabled 和 stopping 限制。Textarea 自身 disabled/readOnly 限制该输入的编辑与键盘发送，保留原生字段语义；若整条任务不可提交，使用根级 readOnly/submitDisabled。Submit 不公开独立 disabled，统一使用根级 submitDisabled；按钮、Enter 与 requestSubmit 都读取同一提交判定，不维护按钮侧的第二份状态。

键盘处理顺序：

1. 调用方 `onKeyDown` 已 `preventDefault()`、IME composition、`nativeEvent.isComposing` 或兼容 keyCode 229 时，不处理 Enter；组合结束附近的确认键不能发送。
2. Shift + Enter 始终保留换行；其他修饰键不擅自注册快捷键。`submitOnEnter=false` 时普通 Enter 换行。
3. 对存在提交意图的普通 Enter，检查根级门控与 textarea 自身状态，使用所属 form 的 `requestSubmit` 进入同一 form 验证和提交路径；不得搜索“第一个 submit 按钮”推测策略。
4. form 提交处理再检查门控；按钮、键盘、外部 `requestSubmit()` 都不能绕过它。回调只调用一次，不把 native onSubmit 与业务 onSend 分别执行。

Root 是 form。Base UI Form 先验证注册的 Field，错误通过 Field.Error 内联展示并阻止后续回调；通过后 Root 在唯一 onSubmit 出口检查提交门控，并调用一次原生 reportValidity，补足没有 Field 包裹的 required 等原生约束。直接使用 Textarea.required 仍会阻止无效提交并显示原生反馈；不先调用 checkValidity，避免重复 invalid 事件。不同时公开 onFormSubmit 造成第二条提交出口。允许纯附件的示例不把 textarea 标为 required，而由应用以“非空文本或至少一个就绪附件”判定。默认工作区上下文不算消息内容。`maxLength` 保留原生硬限制，软限制用 Field 校验，不改写语义。

停止回调属于应用。应用进入 stopping，取消本次模拟/真实运行并保留已得到的内容，再切回 idle；取消失败时回到 running，显示可操作错误并允许重试，不伪装为已停止。停止不清草稿、文件、上下文或待发队列。

## 公开 API 与组合

保留点式组合，根不强制渲染所有工具。以下是公开接口，类型从已安装 Form 和 TextareaControl 派生；省略的都是已继承 DOM 属性，不是额外 runtime 协议。

```tsx
type PromptInputSubmitIntent = "send" | "queue";
type PromptInputRunState = "idle" | "running" | "stopping";
type PromptInputFileSource = "picker" | "paste" | "drop";

type PromptInputProps = Omit<FormProps, "onSubmit" | "onFormSubmit" | "action"> & {
  variant?: "glass" | "flat"; // 默认 glass
  material?: MaterialInput;
  disabled?: boolean; // 默认 false
  readOnly?: boolean; // 默认 false
  runState?: PromptInputRunState; // 默认 idle
  allowQueue?: boolean; // 默认 false
  submitDisabled?: boolean; // 默认 false；应用决定内容是否可提交
  submitting?: boolean; // 默认 false；应用正在接受快照
  onSubmit?: (
    event: React.FormEvent<HTMLFormElement>,
    details: { intent: PromptInputSubmitIntent },
  ) => void;
  onFilesSelect?: (files: File[], details: { source: PromptInputFileSource }) => void;
};

type PromptInputTextareaProps = Omit<TextareaControlProps, "surface" | "focusVisible"> & {
  submitOnEnter?: boolean; // 默认 true
};

type PromptInputAttachProps = ButtonProps & {
  accept?: string;
  multiple?: boolean; // 默认 true
};
```

| 部件                    | 职责与重要属性                                                                                                                                                   |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| PromptInput             | 唯一输入表面、原生 form、共享提交判定、文件入口回调；不拥有文本值                                                                                                |
| PromptInput.Header      | 无材质的顶部布局，可放选中上下文摘要或局部反馈；不生成业务内容                                                                                                   |
| PromptInput.Attachments | 无材质的横向资源带，组合 ScrollArea；子项仍是 Attachment                                                                                                         |
| PromptInput.Textarea    | 真实 textarea；保留 value/defaultValue、onChange/onValueChange、name、required、placeholder、rows、autoSize、maxLength、disabled、readOnly、ref、ARIA 和原生事件 |
| PromptInput.Footer      | 主工具区和动作区的响应式布局；窄宽度换行但不挤掉动作                                                                                                             |
| PromptInput.Tools       | 中性、低强调的工具布局；允许 ModelSelector、Select、Dropdown、上下文入口和 TokenCounter                                                                          |
| PromptInput.Actions     | 固定末端动作组；容纳 Submit 和 Stop，不自己持有运行状态                                                                                                          |
| PromptInput.Attach      | 真实 Button 与隐藏 file input；点击选择后转发到 Root.onFilesSelect，并重置 input，以便再次选择同一文件                                                           |
| PromptInput.Submit      | type=submit；从根派生发送/排队标签、图标、disabled 和接受中反馈；children 与 aria-label 可覆盖                                                                   |
| PromptInput.Stop        | type=button；onClick 请求停止；从根派生 stopping 反馈，保留 Button 属性；不自动取消业务                                                                          |

不增加 PromptInput.Model、Reasoning、Permission 包装。这些值独立演进，直接组合已有组件更明确。Root 的 disabled/readOnly 会约束内置输入与动作；调用方同时把相应 disabled 传给自己组合的模型、设置和上下文入口，不能声称 React context 会自动禁用任意外部子组件。

### 最小可用 JSX

最小例只演示输入和发送结果，展开源码包含全部 import。使用受控值明确展示空白禁发和接受后清理，避免提交空字符串后静默返回。

```tsx
import { useState } from "react";
import { PromptInput } from "@lorelum/lumen-ui/pro/prompt-input";

export default function BasicPrompt() {
  const [draft, setDraft] = useState("");
  const [sent, setSent] = useState("");
  return (
    <div className="w-full max-w-xl">
      <PromptInput
        submitDisabled={!draft.trim()}
        onSubmit={() => {
          setSent(draft);
          setDraft("");
        }}
      >
        <PromptInput.Textarea
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          aria-label="任务内容"
          placeholder="描述你的任务…"
        />
        <PromptInput.Footer>
          <PromptInput.Tools />
          <PromptInput.Actions>
            <PromptInput.Submit />
          </PromptInput.Actions>
        </PromptInput.Footer>
      </PromptInput>
      <p role="status">{sent && `已提交：${sent}`}</p>
    </div>
  );
}
```

非受控用法仍通过 Textarea.name/defaultValue、FormData 与 form.reset 完成，单独示例说明 reset 只影响表单默认值，不会重置应用拥有的附件或模型。Root 不读取 textarea 的字符数推测业务是否可发。

### AgentComposer 的组装方式

下面是边界示意，省略各个选择器的项目映射和文件展示细节；文档中的真实预览必须提供完整映射与处理器。

```tsx
<PromptInput
  runState={runState}
  allowQueue
  submitting={accepting}
  submitDisabled={!readyToSubmit}
  onFilesSelect={(files, details) => addFiles(files, details.source)}
  onSubmit={(_event, { intent }) => {
    const snapshot = captureDraft(); // 文本、就绪文件、上下文及三种独立设置
    acceptDraft(snapshot, intent); // 本地 demo 同步接受；成功后清理该版本
  }}
>
  {contextSummary && <PromptInput.Header>{contextSummary}</PromptInput.Header>}
  {attachments.length > 0 && <PromptInput.Attachments>{attachmentItems}</PromptInput.Attachments>}
  <PromptInput.Textarea value={draft} onChange={(event) => setDraft(event.target.value)} />
  <PromptInput.Footer>
    <PromptInput.Tools>
      <PromptInput.Attach accept={acceptedFileTypes} />
      {contextPicker}
      {modelSelector}
      {reasoningOptions.length > 0 && reasoningSelect}
      {permissionDropdown}
    </PromptInput.Tools>
    <PromptInput.Actions>
      <PromptInput.Submit />
      {runState !== "idle" && <PromptInput.Stop onClick={requestStop} />}
    </PromptInput.Actions>
  </PromptInput.Footer>
</PromptInput>
```

`reasoningOptions` 来自选定模型的能力记录。模型变更时，若旧档位在新模型仍有效则保留，否则使用该模型声明的默认值；没有声明默认值时，仅在宿主明确允许省略时使用默认配置，否则显示“选择推理档位”并暂时禁发，不挑“最接近”的档位，也不虚构 Auto。没有 reasoning 能力时该值为 undefined，不把 Low/Medium/High 当全局枚举。一次切换同步产生有效的模型与档位组合，不留一帧可提交的过期配置。

权限模式来自宿主明确支持的选项，展示名称和简短行为说明；选择器只返回值，不执行提权、不推断文件系统权限。模型变化不修改权限。运行中变更三种设置影响下一次发送或排队快照，不改写已运行与已排队任务。Demo 的队列项编辑只在当前草稿为空时恢复该项快照；有草稿时保留两者，并说明先发送或清空草稿即可编辑，不静默覆盖。被编辑项先移出待发队列，重新提交后再次入队，不修改其他项。这个演示规则属于应用，不固化为 PromptInput API。

## 视觉与响应式层级

- 根是唯一完整的输入表面，Glass/Flat 继续复用 `controlMaterial`、`useSurfaceMaterial` 与 `MaterialFocus`，默认共享中性色。Textarea、Header、Footer、Tools、Actions、Attachments 不重复铺玻璃。
- 编辑文本占主体，附件与上下文位于上方；工具栏靠底。模型名称是工具栏主要文字，档位和权限是同一行的独立轻量入口；它们应是 Clear 中性按钮或现有选择器支持的低强调触发器，不形成三张小卡片。ModelSelector 的触发器定制由其公开 API 提供，禁止在示例用选择器补丁强改内部样式。
- Submit 使用现有 solid + primary；排队动作使用可识别的图标与“加入队列”名称；Stop 使用中性按钮和停止图标，空间稳定。停止不是删除，不使用整面危险色。接受中显示现有 Spinner，减少动态效果下仍有文字状态。
- Footer 使用容器宽度决定工具区换行，动作区不压缩；窄屏下让工具区占独立一行，操作区保持在末端。模型名可截断但保留可访问全名，不能用横向裁切藏掉权限或停止。工具栏不依赖业务页面 className 修复布局。
- 附件带只在存在附件时占空间；上下文摘要只显示实际选中的内容，展开入口仍可聚焦。token 预算仅在应用拥有可信计数时组合 TokenCounter，不为撑满底栏展示伪估算或占位标签。
- 文件拖入的提示只在根范围内出现，使用共享语义强调和简短“松开添加附件”，不盖住正在编辑的整页。仅处理文件拖入；普通文本拖拽和页面其他区域维持原生行为。

材质文档只展示 Glass、Flat 与一个用于复杂底图的中性 Panel 覆盖例，强调实际可读性与表面归属；不遍历六种材质，不把 Danger/Tinted 作为大面积任务编辑区。

## 实现组织、依赖与资源所有权

推荐在现有入口下按已出现的独立职责拆分，不建立可插拔 composer 引擎。

| 文件                                                               | 责任与依赖                                                                                              |
| ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------- |
| `packages/ui/src/pro/prompt-input.tsx`                             | 公开 Root 与点式导出、公开类型；包入口保持不变                                                          |
| `packages/ui/src/pro/prompt-input/context.ts`                      | 根配置、由配置派生的提交意图和文件选择入口；不存业务草稿或队列                                          |
| `packages/ui/src/pro/prompt-input/surface.tsx`                     | Form、共享材质、共享焦点及根级提交门控；合并调用方事件和 ref                                            |
| `packages/ui/src/pro/prompt-input/controls.tsx`                    | Textarea、Attach、Submit、Stop；复用 TextareaControl、Button、Spinner；IME 和按键仍与真实 textarea 绑定 |
| `packages/ui/src/pro/prompt-input/files.ts`                        | 文件 picker/paste/drop 的事件适配与拖入 UI 状态；不读文件、不上传、不创建 object URL                    |
| `packages/ui/src/pro/prompt-input/layout.tsx`                      | Header、Attachments、Footer、Tools、Actions；Attachments 组合 ScrollArea                                |
| `apps/playground/src/features/agent/views/AgentComposer.tsx`       | 三种选择器、上下文和 Attachment 组合；不把模型配置映射放回 UI 包                                        |
| `apps/playground/src/features/agent/hooks/useAgentConversation.ts` | 现有局部模拟继续拥有运行与取消；增加快照队列与明确的接受/停止结果，不创建 runtime                       |
| `apps/playground/src/features/agent/model/models.ts`               | 示例模型配置与各自真实可选档位；应用权限选项独立声明，不写进 PromptInput 或 ModelSelector               |

公共依赖是既有 Form、Button、TextareaControl、ScrollArea、Spinner、共享焦点与材质；底层版本由现有 manifest 固定，包括 `@base-ui/react@1.9.0`、React peer 和 `lucide-react@1.59.0`。不增加 AI SDK、上传库、富文本或队列依赖。Attachment、ModelSelector、Select、Dropdown、Popup、TokenCounter 是调用方按需安装的组合依赖，PromptInput 本身不引用这些业务内容。

文件回调保留选择次序，不按名字偷偷去重；重名文件可以是不同内容。picker 取消不改变草稿。粘贴包含文件时转交文件，纯文本仍走 textarea 原生粘贴；混合文本与文件时保留文字插入并交付文件，不以处理图片为由吞掉文字。调用方先行取消原生 paste/drop 时尊重该决定。没有 `onFilesSelect` 时不接管文件拖入或粘贴，Attach 不提供一个点击无结果的空入口。

`accept` 与 multiple 约束 picker 的选择体验，应用统一校验 picker/paste/drop 的结果。移除、切换任务、组件卸载或把文件移交给消息快照时，由拥有预览 URL 的应用决定释放时机；不能在草稿清空时提前 revoke 仍被消息使用的 URL。组件不读取或释放调用方提供的 URL。

## 迁移与交付边界

1. 替换 Root 的单一 disabled 判定，保留真实 form、onSubmit 首参数和常用原生能力；调用方旧的单参数 onSubmit 可继续接收事件，但本站与 Demo 一次迁到明确的 intent。删除基于 DOM 查询第一个 Submit 的键盘策略，不维护旧策略分支。
2. 将 AgentComposer 的隐藏 file input 和拼装按钮迁到 Attach；附件仍使用 Attachment，文件与预览状态留在应用。替换 wrap chip 列表为有限高度的横向资源带。
3. 迁移 `generating ? Stop : Submit`：启用 queue 的示例并列操作，禁用 queue 的示例保留停止和解释；`useAgentConversation.send()` 不再承担用户点击后静默拒绝的正常交互。
4. AgentComposer 同时接入 ModelSelector 的批准 API、独立推理设置 和权限 Dropdown；删除能力 Badge 堆叠与“本地演示”工具栏占位，演示性质放页面说明。模型内部设计以 ModelSelector 方案为准。
5. 更新 `scripts/registry/items/pro.ts` 的 PromptInput 文件列表、`proRegistrySources`、真实基础依赖和嵌套相对 import 重写。现有构建已扫描 Pro 直系入口，`./pro/*` exports 已存在，不重复新增入口机制；辅助目录需随 registry 交付，不能只把根文件装进去。包根的公开导出保持同源。
6. 重写站点示例与参数数据，检查 Preview、源码、导出 Markdown 同源；后续实现使用已有 tasks 文档登记，不在本设计里声明组件已经交付。没有兼容别名、旧队列路径或第二套公开输入 API。

仅修补 Enter 并保持现有工具栏，不能解决运行时下一条任务的去向，也无法解释附件和配置的真实关系。反过来把文件上传、模型调用、配置协议和队列全部内置，会强制消费方接受一个业务 runtime。本方案集中 UI 必须一致的发送规则，应用继续持有业务状态；新增的根状态有明确成本，但它避免每个按钮和快捷键分别拼接互相矛盾的条件。

维护演练：新增一种模型档位只修改应用数据和对应选择器内容，PromptInput 不变；上传失败由应用更新 Attachment 和 `submitDisabled`，不影响正在运行任务的 Stop；将本地模拟替换成真实服务时，只替换接受、运行、取消和上传实现，根仍接相同 UI 状态与意图。

## 文档能力覆盖

页面继续按“安装、用法、示例、参数”四段组织，`用法` 仅保留一个最小预览；每个公开部件独立参数表。下表是能力覆盖，不强制一行一个文件或章节：运行与排队可共享一个有模式切换的示例，附件选择与失败恢复可共用实际文件列表，外观与材质可在同一组对照中展示。合并后仍应让读者找到对应操作，不把所有状态塞进一个巨型演示。异步接受只用局部状态与一次快照说明，不创建通用版本追踪、队列或 Demo 运行框架。

| 用户要学什么     | 示例/文件                         | 必须可观察的结果                                                                 |
| ---------------- | --------------------------------- | -------------------------------------------------------------------------------- |
| 输入并发送       | `basic.tsx`                       | 空白禁发，Enter/按钮接受相同内容，成功后清空                                     |
| 使用非受控表单   | `form.tsx`                        | name/defaultValue/FormData/reset，Field 内联错误，原生 required 与附件条件的区别 |
| 长内容和换行     | `multiline.tsx`                   | 增长、删除后收缩、上限内滚动、submitOnEnter=false、IME 不误发                    |
| 运行中继续输入   | `running.tsx`                     | Stop 固定，草稿保留，无队列模式 Enter 换行                                       |
| 加入队列         | `queue.tsx`                       | 排队与停止并列、顺序与快照、编辑/移除、停止后暂停推进                            |
| 添加附件         | `attachments.tsx`                 | picker、粘贴、拖入汇入同一列表，预览与移除，同文件可再次选择                     |
| 附件准备失败     | `attachment-errors.tsx`           | 准备中与失败阻止发送，重试/移除恢复；文字和 Stop 不受阻                          |
| 模型、推理与权限 | `agent-settings.tsx`              | 三个独立入口，模型差异、下一条生效、不改变运行快照                               |
| 带入上下文       | `context.tsx`                     | 选择实际示例资料、可查看/移除摘要，发送快照带入对应资料                          |
| 提交接受失败     | `submission.tsx`                  | 接受中禁重复提交，失败保留输入，新草稿不被晚到成功清掉                           |
| 禁用与只读       | `states.tsx`                      | 输入/复制/发送/停止行为符合状态表，外部工具显式接 disabled                       |
| 表面与布局       | `appearance.tsx`、`materials.tsx` | Glass/Flat 的完整配方、适用的 Panel 覆盖、窄容器仍能找到动作                     |

常用参数必须逐项列出 value/defaultValue、onChange/onValueChange、placeholder、rows、autoSize、style.maxHeight、name、required、maxLength、readOnly、disabled、submitOnEnter、runState、allowQueue、submitDisabled、submitting、onSubmit、onFilesSelect、accept、multiple、variant、material、ref 和关键 ARIA。继承 Button 的部件说明 type 由语义固定；布局部件说明只有布局与原生 div 属性，不能给它们编造材质默认值。

## 验收标准

本阶段检查设计与真实源码一致、API 示例前后一致、每项能力有归属和可验结果。后续实施需完成以下行为和结构检查；浏览器、截图或点击验收只有获得该轮明确授权后才执行，静态检查不声称证明视觉效果。

- 一个普通 Enter 只接受一次；IME 确认、Shift + Enter、外部 preventDefault 不发送。按钮、requestSubmit 与键盘都经过相同 gate；运行中移除 Submit 不会触发隐式发送。
- 运行中可写下一条；有队列时明确排队，没有队列时明确等待；Stop 不因空输入或文件失败不可用。stopping 禁止重复停止与抢先发送，失败可恢复运行态。
- 排队快照包含当时的文本、附件、上下文与配置；后来修改不会变更旧项；停止保留队列并暂停推进。异步接受成功不抹掉新草稿，失败不丢旧输入。
- picker/paste/drop 三入口使用同一应用校验；没有文件处理器不接管事件；纯文字和混合粘贴不丢文字，选同一文件两次有两次明确回调。准备中、失败、移除、重试可形成完整路径。
- 真实 textarea 的 ref、标签、FormData、受控与非受控、自适应和 reset 仍可用；超高文本由 textarea 自己滚动，附件带不会撑爆输入面板。
- 模型没有 reasoning 时不显示假档位，模型切换不会留下不支持的值；权限独立，运行中改设置仅作用于后续快照。
- 检查 UI 类型、站点/playground 类型、lint、构建；有针对性的交互回归覆盖提交 gate、IME、队列与草稿保留，不用源码字符串断言视觉 class。检查 registry 安装后的文件闭包和真实消费项目类型解析，以及生成文档中的完整示例。
- 结构检查确认只有组件拥有 UI 门控，应用拥有队列/上传/模型能力和快照；只使用既有基础组件与共享材质，删除旧 DOM 查询、手写 picker 重复逻辑和旧示例路径。

后续可重新开启的范围是明确的：只有用户要求语音、富文本 mention、斜杠命令或真正跨会话草稿时，才为这些交互补专门设计；不能为了工具栏看起来丰富先放无行为图标。真实服务接入与权限执行属于消费应用，不能以完善 PromptInput 为由引入后端。
