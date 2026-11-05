# Tool 预设：按工具用途展示输入与结果

推荐新增独立包 `@lorelum/lumen-ui-tool-presets`，目录为 `packages/tool-presets`。主包继续拥有工具行、状态、聚合和展开；扩展包提供 Read、Edit、Command 的完整展示预设。消费者安装扩展包与 `@pierre/diffs` 后，只适配宿主数据，不必为每种结果重新写详情。本设计替换 [ToolCall 设计](./tool-call.md) 中把 Edit 示例交给 `CodeBlock language="diff"` 的选择，其余状态与聚合契约保持一致。

本阶段交付展示、类型、安装说明与 Agent Demo 接入，不执行工具，不请求文件，不提供人类 retry，不新增 runtime、通用注册表或协议自动识别。

## 源码依据与用户路径

`tool-call/metadata.ts` 按 ID 保留最新快照，`group.tsx` 聚合并把同一泛型 `Call` 传入 `ToolCallItemView`；`item.tsx` 负责共享 disclosure、图标、Shimmer、状态和详情生命周期。`label.ts` 将名称、target、耗时拼成字符串，无法独立表达文件路径提示与增删统计。`AgentToolCall.tsx` 则先无条件显示输入 JSON，再显示 output，导致 Read 的路径和输入重复、Edit 只得到代码高亮。

目标路径是宿主记录进入一次显式 `getPreset` 适配，扩展包形成展示数据与 metadata，原有 ToolCall 完成聚合和展开，详情由预设渲染。Read 收起时显示 `Read  item.tsx  用时 0.3 秒`，悬停文件名看到完整路径；展开只看读取内容。Edit 行显示 `Edit  item.tsx  用时 0.3 秒  +8 −3`，展开看到真实 diff。Command 行直接显示命令，展开看输出及明确的退出码；不重复铺一块输入 JSON。长目标仍单行省略，左图标、右箭头和单一 Shimmer 保持一致。

## 类型与组装

扩展包公开 `ToolPreset` 判别联合与 `useToolPresetProps`；宿主 `Call` 泛型保持原样。以下省略类型 import，所有数据均为展示快照：

```tsx
type ToolPreset =
  | { kind: "read"; path: string; content?: string; language?: string }
  | { kind: "edit"; source: EditSource }
  | { kind: "command"; command: string; output?: string; exitCode?: number; count?: number }
  | { kind: "custom"; header?: ReactNode; details?: ReactNode; metadata?: ToolCallMetadata };

type EditSource =
  | { kind: "patch"; patch: string }
  | { kind: "files"; files: readonly { path: string; before: string; after: string }[] };

function useToolPresetProps<Call extends ToolCallData>(
  calls: readonly Call[],
  options: {
    getPreset: (call: Call) => ToolPreset | undefined;
    renderLabel?: (call: Call, preset: ToolPreset, defaultLabel: ReactNode) => ReactNode;
    renderDetails?: (call: Call, preset: ToolPreset, defaultDetails: ReactNode) => ReactNode;
  },
): Pick<ToolCallProps<Call>, "getMetadata" | "renderLabel" | "renderDetails">;
```

```tsx
import { ToolCall } from "@lorelum/lumen-ui/pro/tool-call";
import { useToolPresetProps } from "@lorelum/lumen-ui-tool-presets";

function ToolRecords({ calls }: { calls: readonly HostCall[] }) {
  const props = useToolPresetProps(calls, {
    getPreset(call) {
      switch (call.toolName) {
        case "Read":
          return { kind: "read", path: call.input.path, content: call.output?.content };
        case "Edit":
          return { kind: "edit", source: { kind: "patch", patch: call.input.patch } };
        case "Shell":
          return { kind: "command", command: call.input.command, output: call.output?.stdout };
        default:
          return undefined;
      }
    },
  });
  return <ToolCall calls={calls} {...props} />;
}
```

`HostCall` 是宿主已有的 toolName 判别联合，不要求改成库协议；同一 props 可传入 Conversation 的 ToolCall 配置或独立 `ToolCall.Item`。hook 只按本次不可变快照派生并 memoize 展示结果，不保存事件历史。重复 ID 与主组件一致采用最后一份记录；一次派生供三个回调共用，不能在 metadata、header、details 中重复解析 patch。`getPreset` 不按工具名猜测，命名映射由上例宿主明确配置。

预设生成 icon、target、activity 与 hasDetails；显式 `call.metadata` 最后覆盖预设默认值，保持宿主对分类、资源身份和详情开关的控制。Read/Edit 的 target 使用文件名，完整路径留在资源与提示中；Read 的资源是显式 path，Edit 从标准 diff 结构取得文件路径，宿主可覆盖 activity 以指定规范身份。Command 仅透传显式 count，缺省仍按调用数聚合。未知工具返回 undefined，保留主组件默认名称和分类，并明确设为 `hasDetails=false`，避免统一 renderDetails 回调制造空展开；不制造 JSON 详情。专用输出用 custom，已有预设的局部替换用两个覆盖回调。覆盖只影响内容，不接管行状态和 disclosure。

## 主包的最小扩展与包内责任

主包仅新增 typed `renderLabel?: (call: Call, defaultLabel: ReactNode) => ReactNode`，同时接入 Group 和 Item。defaultLabel 是主包已经组成名称、target、耗时的完整 Shimmer 节点；slot 位于 Shimmer 外侧，只替换文字区域的内容，不替换图标、actor、错误、状态、箭头或触发器。扩展包用 Tooltip 的非交互 span 触发器包住 defaultLabel，提示完整路径；Edit 在其后添加静态增删统计，不扩大 Shimmer 的字符串 children API，也不在 disclosure button 内嵌另一个按钮。名称、文件名和耗时仍共用主包的一个 Shimmer；扩展包不复制光效、计时文本、行高或第二条工具行。省略 slot 时完全沿用原渲染。

`src/types.ts` 拥有展示联合；`src/presentation.ts` 派生轻量 header、metadata 与 Edit 文件统计；`src/use-tool-preset-props.tsx` 负责泛型适配与覆盖优先级；`src/read.tsx`、`command.tsx` 组合主包 CodeBlock；`src/edit.tsx` 组合 Pierre。`src/index.ts` 只导出 hook 与公开类型。没有执行状态、时钟、网络客户端或工具名分派表。

Read 只渲染 content，空字符串显示“文件内容为空”，undefined 不生成空详情。Command 的 command 已在行内，不再重复命令输入块；输出空字符串可表达“无输出”，undefined 保留尚无输出的事实。失败调用保持单行，不自动追加错误说明；error 保留在数据中供宿主按需用于详情，部分结果仍可展开，组件不改写 status。

Edit 的 patch 使用 `parsePatchFiles` 解析、`FileDiff` 展示；before/after 使用 `parseDiffFromFile` 后同样交给 `FileDiff`。统计读取同一份解析后的 hunk 数据，不用逐行前缀正则猜测，也不把 patch 回显冒充 diff。多文件逐文件展示，行内显示首个文件名及其余文件数，统计为本次总和；仅改名或无文本增删允许 `+0 −0`。不完整或非法 patch 显示“差异数据不完整”及原始 patch 的只读文本，不能显示伪造统计或修改工具执行结果。Pierre 的具体 props、文件元数据和取消/挂载清理由安装版本的官方类型确认；此边界保留其完整类型与公开 options，不另造缩水 Diff API。

## 构建与消费边界

扩展包只提供 ESM 根 export：`.` 同时指向 `dist/index.js` 和 `.d.ts`；重型适配样式确有需要时随模块导入并将 `**/*.css` 标记为 sideEffects，不新增主题包。peerDependencies 为 React、React DOM、`@lorelum/lumen-ui` 和 `@pierre/diffs`，开发版本用 workspace 或已核对的精确版本；所有 peer 及子路径均 external。主包 manifest、根入口和 registry 不导入扩展包，保证只安装主包不会拉入 Pierre。扩展包本阶段只提供 npm 包导入；主包 shadcn 安装路径保持原边界，不生成一套依赖 npm 主包的重复工具行源码。

Vite 为扩展包显式配置 index 入口；声明构建使用主包已生成的类型。根构建顺序调整为 theme、ui、tool-presets、playground、site，不能依赖旧 dist。开发应用 alias 指向扩展源码，Tailwind `@source` 同时纳入 `packages/tool-presets/src`；真实消费者扫描扩展包 dist，并照常引入主包 theme.css。Pierre 内部样式与主题只通过其公开接口接入，不要求应用 Tailwind 扫描 Pierre 的 Shadow DOM，也不在全局 CSS 越界覆盖它。

`scripts/pack.ts` 增加扩展包独立 staging 与 tgz，不套用主包 registry 文件清单。扩展包名称只发布 scoped 形式，主包 scoped/unscoped 打包继续共用源码；扩展包明确依赖 scoped 主包，不隐式混装两份。构建、pack 与隔离安装属于验证，不执行公开发布。

## 文档分区

“工具预设”独立于 Pro 组件目录。接入页集中说明扩展安装、扫描配置、适配 Hook 和自定义结果；Command、Edit、Read 各自展示真实输入输出形态和专属参数。ToolCall 保留列表、状态、展开和通用插槽用法，通过链接进入预设专区。示例仍使用真实 TSX，同时供交互预览、源码和 Markdown 消费。

## 实施与验收

先补主包 slot 和类型，再实现扩展包及三种预设，随后把 Agent Demo 的通用输入/输出 CodeBlock 分支切换为一次 typed 适配，并以真实 unified patch 替换 diff 高亮。Web 链接等专用详情使用 custom；移除这次被替代的详情分派，不保留两个默认 renderer。

行为验收覆盖 Read 内容/空文件/无结果、Edit 单文件/多文件/before-after/非法 patch、Command 部分输出/退出码、custom 覆盖、同 ID 更新、错误保留及展开时才挂载重型详情。结构验收检查 hook 保留 Call 判别联合、主包无 Pierre 导入、三处回调复用同一展示派生、行状态和 presence 仍由主包拥有。维护演练：改 Read 文件名展示只改扩展 header；Pierre API 变化只改 Edit 适配；两者均不复制或修改 disclosure。

通过类型检查、lint、顺序构建，并在隔离项目安装真实 tgz 与显式 peers，验证 exports、声明、Tailwind 扫描及生产打包。浏览器、截图和点击不属于本次授权，外观与实际交互另行标记未验，不以静态检查替代。
