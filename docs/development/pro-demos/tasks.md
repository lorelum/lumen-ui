# 双 Demo 与 Pro 交付任务

这是双 Demo 的唯一进度入口。一次只细化当前组件与下一组件；每个组件完成源码、安装、文档、Agent 实装、本次获准的检查和审查后 commit/push，核对远端并连续研发下一组件，直到整个 Agent Demo 可演示。长期方案见[总览](README.md)。

## Agent Pro 重设计

旧交付记录保留为历史证据，不代表满足本轮长任务交互要求。方案见[重设计](redesign/README.md)。

- [x] 核对源码、用户截图与旧规划，明确批量工具和有序过程作为默认场景；修正单工具、两三条消息的规划限制。
- [x] Astra medium 完成 ToolCall、Conversation、PromptInput 单组件设计，主线程对齐依赖与状态所有权。
- [x] 补齐 Reasoning、ModelSelector、Plan 的单组件设计。
- [x] ToolCall：批量摘要、单项细节、运行中、失败及并行；文档、安装与 Agent 实装。
- [x] Reasoning：公开过程摘要与流式状态；Message：角色、内容及动作；文档、安装与实装。
- [x] Conversation：有序内容的完整组合、长任务阅读、跟随与历史；迁移旧单 tool 模型。
- [x] ModelSelector：模型元数据、搜索、可用状态与独立推理设置组合。
- [x] PromptInput：统一提交意图、附件入口、停止与运行中输入的可见结果。
- [x] Plan：紧凑步骤、当前任务、完成摘要与真实更新，删除默认百分比展示。
- [x] 移除 Artifact 公共包装，文件入口复用 Attachment，Demo 独立组合阅读区；检查安装与文档引用。
- [x] 核对确认、追问与来源在长任务中的位置和处理后表现。
- [x] 完成静态检查与集成并更新路线图；未获本轮要求，不做浏览器验收。
- [x] 本轮重设计提交 `f2bd569` 并推送，已核对远端 main 与本地提交一致；此前材质细边调整独立提交为 `50ce935`。

### 本轮交付证据（2026-11-04）

- 三个 Astra medium 分别负责单组件设计，再实施 ToolCall、Conversation/Reasoning、ModelSelector/PromptInput；Plan 另行设计后实施。主线程核对组件依赖并接入 Demo，没有按页面顺序先画占位壳。
- 按用户补充反馈修正工具行：左侧固定工具图标，右侧展开箭头；阶段与单项一致，短结果同一行显示，状态不替换工具身份。提供 icon 属性并接入命令、文件及子任务示例。
- Demo 使用有序 parts，长任务包含 80 次调用的三个阶段；重试追加记录，已处理确认和追问变成紧凑结果。运行中可编辑、排队、停止和恢复待发任务，设置在发送时形成快照；普通文件入口组合 Attachment，阅读区留在应用。
- Sol 独立审查发现回到最新后跟随标记残留，以及工具详情关闭首帧卸载两项问题，均已修复。输入提交额外收敛为根门控，补齐普通 required 与 Field 两种验证路径。
- 全仓 typecheck、lint、format:check 和完整 build 通过；Pro 定向测试 26 项通过。构建保留已有模块指令与大 chunk 警告。
- 六个重做/新增入口的 registry 本地引用闭包完整；在隔离目录实际安装本轮 npm tar 包，并将生成的 registry 源码放入同一消费者，两条入口的 TypeScript 检查通过。消费者和产物位于临时目录，不入库、不发布。
- 六篇实际 Markdown 路由均返回 200，含 4–9 段完整 TSX 及参数，没有残留 ComponentPreview 标签。源码、预览与 Markdown 同源。
- 没有执行浏览器、截图或点击验收；默认视觉、动画和真实键盘操作仍需按用户明确要求验收，静态和隔离检查不替代这些证据。

## Agent 事件呈现修正（2026-11-04）

本节取代上轮“手工阶段标题”和“只展示公开摘要”的模型限制；保留上轮输入器、模型选择、计划与阅读位置修复。

- [x] Reasoning 区分 raw 原文与 summary 标题；默认 Thinking/单行原文预览、无正文静态标题、Shimmer、真实耗时与六种状态。完成不替用户收起内容。
- [x] ToolCall 接收原始 toolName/input/inputText/output/error；metadata 分类与明确资源/数量生成摘要。同 ID 快照原位替换，batch 中每个调用独立；typed renderDetails 直接读取原始载荷。单项图标在左，箭头在右。
- [x] Conversation 改为逐条 tool 事件，自动聚合；reasoningDisplay 显隐决定是否保留 Thinking 分界。隐藏只影响呈现，不跨正文/custom/compaction/消息聚合；组 key 保持首条 ID。
- [x] 上下文压缩作为独立 compaction 事件与 Conversation.Compaction 部件，展示正在压缩、完成和失败，不改写历史数据。
- [x] Demo 保留 80 次工具调用，迁移实际输入/代码/diff/命令/链接展示；本地发送按顺序演示参数流入、等待、运行与结果，停止保留草稿和队列，重试保留原失败并追加记录。
- [x] 中文文档提供同一数据的两种呈现、工具参数流、类型化详情、压缩、百次调用与阅读示例；AGENTS、Skill、设计和路线图同步。
- [x] Pro 测试 38 项、175 个断言通过；全仓 typecheck/lint、完整 build、registry 闭包通过；独立 npm tar 与 registry 源码消费者 TypeScript 通过。
- [x] 最终全仓格式检查通过；Conversation、Reasoning、ToolCall 实际 Markdown 路由均返回 200，分别包含 7、6、9 个完整 TSX 示例与参数表，无残留预览占位标签。
- [x] Sol 窄代码审查未发现阻断，核对状态、统计、分组、退出挂载、阅读锁与 Demo 停止/重试。
- 未执行浏览器、截图或点击验收；不将以上静态结果视为视觉、动画或真实滚动验收。

## ToolCall 展示职责修正

- 工具记录不提供人类手动重试或取消单个工具的默认入口。原先记录中的 Demo 单工具重试交互被此规则替代。
- 删除 Agent Demo 的重试按钮、回调、计时器和仅用于回查调用的 context；失败记录保留，示例以 Agent 发起的新 ID 调用表达后续尝试。
- 文档“失败记录”展示独立失败及后续运行状态；复制和查看日志属于内容操作，整轮停止继续由 PromptInput 承担。AGENTS 与 Skill 同步此边界。

## 默认表面统一与文档整理

- [x] 按实际区域补查未接材质的 Pro：Sidebar 移除不透明底色，PageHeader 增加默认中性 Panel，两者提供 plain/material；Card 配方提取共享，内部结构不重复绘制。Agent 右侧阅读区组合 Card，渐变移到 AppShell 共同底层。完整类型、lint、格式与构建通过，65 个 registry 文件闭包核对通过，未做浏览器验收。
- [x] Agent 主区加入局部静态渐变底层，使用主题品牌色与派生色；侧栏和组件材质保持原有配置。无动画、额外模糊滤镜或点击区域。Playground 类型检查、lint 与构建通过，未做视觉验收。
- [x] 普通组件表面统一通过私有 `useSurfaceMaterial` 去除暗色渐变，染色和材质参数仍由主题管理；设计见[默认表面与染色](../默认表面与染色.md)。
- [x] 补齐 Button、Card、Dialog、Badge、Avatar、Select/Dropdown 弹层遗漏，已有合规表面等效迁移。底层材质、轨道与运动层保留原有职责。
- [x] ModelSelector、Agent 页头和附属操作使用中性 Glass；保留有用途的轻量导航、消息气泡 Flat 与状态标签。
- [x] Button 文档分开展示样式与颜色，材质章节说明覆盖顺序；主题文档、ModelSelector 参数、Pro 示例、AGENTS 与 Skill 配方同步。
- [x] 完整 build、全仓 typecheck、lint、format:check 通过；现有材质解析测试 6 pass。65 个 registry 项的本地导入无缺失，51 项按需带入表面 helper。独立 Sol 代码审查无阻断。
- [x] 按用户要求未安排浏览器、截图或点击验收；静态检查和构建结果不作为视觉验收。

## 阶段 0：Playground 基础（已完成）

- [x] 核对现有 Dashboard、外观消息、站点多入口和包构建链。
- [x] 收敛旧设计，删除生产化会话与运行协议，明确展示型 demo 边界。
- [x] 同一 mount/Provider/样式支持 Agent、Dashboard 两个明确入口，旧 Dashboard URL 保持可用。
- [x] 首页能切换两套 iframe 并独立打开；外观更新不重挂载当前 frame。
- [x] 外观合同补 pointer，旧偏好缺字段默认 true；两入口同步 preset/mode/color/radius/pointer。
- [x] 独立与嵌入模式各有唯一外观 owner，共用外观控件。

验收：两套 demo 的独立页面和站内预览均打开；Dashboard 搜索与新建等既有操作保留；修改外观不清空输入或项目状态。Agent 基础页只展示真实组成，不提供假发送或空菜单。

## 阶段 1：AppShell → 立即实装（实现与安装完成）

- [x] AppShell 可调用根与 Navigation/Header/Main/Aside 点式部件；布局不含业务与材质。
- [x] Main 支持 body 与 panels 滚动；导航/检查区状态由调用者控制。
- [x] npm pro 子路径、声明与 registry 真实文件闭包完整。
- [x] 中文 Pro 分区、实际 TSX 预览/源码/Markdown、逐部件参数和路线图同步。
- [x] Dashboard 删除被替代的旧 grid 壳，Agent 同时采用公共 AppShell。
- [x] 相关 typecheck、lint、build；AppShell 的 tgz 与 shadcn 真实消费安装各一次。
- [x] Edge 桌面宽窄检查双入口、外观状态保留、固定头部/main 滚动。
- [x] AppShell 文档可选区域与 panels 的浏览器交互验收。
- [x] Sol 审查完整 diff、检查敏感数据后本地 commit。

## 空壳纠正

- [x] 删除临时侧栏、欢迎简报、营销内容、Dashboard 跳转与无真实消费的 workspace fixture。
- [x] Agent 仅保留 AppShell 空结构与独立外观宿主；长期文档与开发规范同步独立、逐组件和无占位内容规则。
- [x] 纠正提交 `82635bd` 推送到 main，`git ls-remote origin refs/heads/main` 与本地完整 SHA 一致。
- [x] Edge 检查 Agent Main 无子节点与文字、没有 Navigation/Aside，独立外观 Popup 可打开。
- [x] 实际查看空壳亮暗截图及关闭浮层后的稳定截图，确认没有临时内容。

## 验证记录

2026-11-03：

- 根 `bun run typecheck`、`bun run lint`、`bun run format:check` 与按依赖顺序的 `bun run build` 通过。文档最终修改后站点 typecheck 再次通过。
- `bun test packages/theme/src/appearance.test.ts`：2 pass，覆盖历史偏好补 pointer、显式 false 保留和消息完整校验。
- `bun scripts/pack.ts` 生成本地 tgz。空消费项目安装 scoped tgz，并通过官方 shadcn CLI 安装 `/r/app-shell.json`；文件正确落在 `src/components/ui/pro/app-shell.tsx`。同时导入 npm Pro 子路径与生成源码，TypeScript 和含 Tailwind 插件的 Vite 构建通过。
- 两个应用的双 HTML 入口、`dist/pro/app-shell.js/.d.ts`、registry、Pro Markdown 与 llms 全文均生成；Markdown 含实际 TSX、安装命令和五个部件参数。
- 构建有 Vite/Fumadocs 的模块指令、CSS 与 chunk 大小警告，没有构建失败。浏览器首轮遇到 5179 服务退出，已恢复正常开发服务继续验证，不将连接失败当作组件问题。

- Edge headless 实开首页与两个独立入口；首页由 Agent 切到 Dashboard，独立链接打开正确页面。Dashboard 搜索后切 mode/color/radius/pointer，iframe document、AppShell/main/input DOM 节点与输入“品牌”均保持。独立外观 Popup 调为 dark/24px 时仍是同一个唯一 Provider。
- Dashboard 在 1440×1000、1000×800 下 main 分别滚动 755px、1335px，header/sidebar 几何不变、window.scrollY 为 0。已查看 Agent 亮色与 Dashboard 暗色截图，没有明显布局错位。
- 新建项目已成功显示新行；后续详情的自动断言因项目名同时匹配收藏/更多按钮而中断，未将这项写成已验证。AppShell 文档隐藏 Navigation/Aside 后填满、panels 内外滚动的浏览器验收未完成，保留为定向补验项；不以构建或源码替代。
- 浏览器观察到站点 React script tag 警告和一条 404，未定位具体资源；没有捕获到 pageerror。它们未被当作产品回归结论，也未计入通过项。
- 空壳纠正后，Playground typecheck、相关 lint/format 与暂存 diff/敏感扫描通过；Edge 在 1440×1000 确认 AppShell 全视口、Header 72px、Main 928px，Main 的 childCount 为 0、text 为空，Navigation/Aside 均为 0，外观 Popup 可以打开。

截图和几何 JSON 保存在本次临时验证目录，不入库。构建成功不能替代浏览器验证。

## 交付结果

独立 Agent Demo 已完成本清单范围。后续组件按真实产品需求单独立项，不把路线图其余 Pro 组件自动纳入本次 Demo。

## 完整 Agent 目标

- [x] 独立入口与站内 iframe、固定壳、Sidebar 分组任务与新会话、实际页头操作。
- [x] 简洁新会话与固定场景选择；消息包含 Markdown、代码、附件、复制。
- [x] 草稿、发送与 IME、停止、模型选择、本地附件增删；外观更新不丢状态。
- [x] 普通生成直接完成，工具输入输出与状态可展开，来源可查看。
- [x] 产物右侧只读预览与源码，复制和下载。
- 检查器范围：来源原文与产物；不为界面形式添加文件树/diff/IDE，也不将其列为完成阻碍。
- [x] 可重复的追问、允许/拒绝模拟外部动作、失败与重试分支；拒绝保留已有内容。
- [x] 有实际内容的简短计划/子任务，不创建调度器。
- [x] 每个公共 Pro 的 npm、shadcn、中文文档、真实 TSX、参数与 Markdown 完整；最终构建、截图、任务核对、工作区 clean 与远端同步。

后续不提前建立 runtime、持久会话、API client、事件总线、重试 checkpoint 或大型状态 store。

## Sidebar 初版需求与文档覆盖（2026-11-03）

- 用途：Agent 左侧导航可展开/收缩，任务项可分组；新会话由调用方在 Header 中组合 Item。Sidebar 不保存任务、会话或路由状态；Agent Main 继续留空。
- API：`Sidebar` 拥有唯一折叠状态，支持 `collapsed`、`defaultCollapsed`、`onCollapsedChange`；公开 `Header`、`Content`、`Footer`、`Group`、`Item`、`Trigger`。Content 使用 ScrollArea；Group 通过必需的 `label` 命名；Item 复用 Base UI Button 与共享 focus，提供 `icon`、`active` 并保留 render/ref/事件；Trigger 组合 Button 切换折叠。受控消费者可在 AppShell.Header 用自己的 Button 更新同一折叠值。
- 边界：窄屏 Drawer 不由 Sidebar 自动管理，本轮 Agent 展示不实现该行为；路线图改为由调用方组合 Drawer。Agent 的少量任务 fixture 只在真实消费点创建，选中后清空或切换可观察的侧栏状态，不往 Main 增加临时内容。
- 文档覆盖：安装说明 npm 与 shadcn 两条入口；最小分组导航示例展示实际选择和折叠；受控导航示例展示新会话选择与侧栏外按钮控制同一份 collapsed；长列表示例展示 Content 滚动、固定头尾和禁用项；参数表逐项覆盖 Root、各公开部件、Group 的命名、Item 的 Button 属性及 Trigger 的可访问名称。
- 安装闭包：`@lorelum/lumen-ui/pro/sidebar`、根点式导出与 registry；shadcn 产物纳入 Sidebar 实际组合的 Button、ScrollArea 文件闭包，并重写安装后的相对 import。验证使用真实消费项目，不依赖仓库内已有组件安装。

### Sidebar 交付验证

- [x] 点式组件与全部公开类型、npm 根导出/pro 子路径、shadcn 实际依赖闭包、中文文档与三个真实示例、逐部件参数和路线图。
- [x] Agent Navigation 直接使用 Sidebar，唯一受控折叠值与任务选择在 Agent owner；Main 保持空白，Dashboard 未改。
- [x] UI、Playground、site typecheck，目标 lint/format、完整 build 通过。文档导出含三个实际 TSX 与参数，llms 全文包含 Sidebar。
- [x] scoped tgz 安装与官方 shadcn CLI 安装均完成；消费项目同时导入 npm 根/pro 路径与安装源码，包含 ref/render 类型用例，TypeScript 与 Vite/Tailwind build 通过。registry 18 个文件目标唯一，主题 CSS import 随安装生效。消费构建有既有模块指令与 CSS at-rule 警告，未当作视觉证据。
- [x] Edge 1440×1000：宽度 256 → 64.1 → 256px；任务与新会话 current/active 唯一切换，Main 始终为空，pageErrors 为空。实际查看修正后的展开/折叠截图，普通项透明，当前项有可辨 accent，不再逐行玻璃胶囊。
- [x] Sol CR 修正 Button 覆盖 slot 与 Trigger 事件取消组合，确认不把 AppShell 包进 Sidebar、不复制 controlled 状态；registry CSS 合并缺口已修。
- [x] `9a480c7` commit/push 完成，远端 main 与本地 SHA 一致。

## PageHeader 需求与文档覆盖

- 用途/API：页头按 Leading、Content、Title、Description、Actions 组合；Root 是 div，可放入 AppShell.Header，避免嵌套 header。结构层无材质/状态；标题、面包屑与动作由调用方组合。
- 公开能力：对应 DOM 属性/ref 保留，内容区允许收缩，操作区换行；次要操作由调用方组合 Dropdown，不基于 children 自动搬动或复制按钮。
- 文档：最小标题操作、带说明与前导操作、Dropdown 次要操作三个真实例子；各部件独立参数表；Agent 用外部 Button 控制已有唯一 collapsed，任务切换同步实际标题。
- 验证：类型/lint、增量UI bundle+registry/文档导出、复用消费项目；Agent标题切换/外部折叠及一张截图，Sol CR后提交推送。

### PageHeader 交付验证

- [x] 公开点式 API/types、根与 npm Pro 子路径、单文件 shadcn、中文文档与三个真实 TSX、各部件参数、A–Z 分区和路线图同步。
- [x] Agent 页头实际标题、外部折叠与新会话动作接入；Main 继续空白。
- [x] UI/Playground/site typecheck、目标 lint/format、增量 UI 与 site build 通过；Markdown 包含三个真实例子与参数，llms 包含 PageHeader。
- [x] 在同一消费项目真实安装新 tgz（独立文件名避开 Bun 同名缓存）和官方 shadcn page-header；npm/ref 类型与安装源码同时通过 TypeScript、Vite/Tailwind 编译。
- [x] Edge 实际切任务更新标题、Header 外部按钮收缩 Sidebar 至 64.09px、折叠下新会话同时复位 title/current；Main 空，pageErrors 为空。已查看稳定截图。
- [x] Sol CR 无阻断问题，确认 Root div 避免 header 嵌套、ref 原样透传、唯一 collapsed 与纯派生标题。
- [x] `9985f8f` commit/push 完成，远端 main 与本地 SHA 一致。

## AppShell 文档补验

- [x] 修正测试脚本的跨示例全局查询与重复源码文本匹配后，Edge docs 检查通过；两张截图实际查看。
- Regions：两个 checkbox 均未勾选，Navigation/Aside 均消失；shell x=335/w=770，Main x=336/w=768，扣除边框后填满。
- Panels：Main overflowY=hidden/scrollTop=0；内部 panel scrollTop=334，clientHeight=324、scrollHeight=658；Header y 前后均 536.06，windowScrollY 前后均 1952。pageErrors 为空，原 MDX script 与未定位 404 保留为观察，不作为产品回归结论。

## Message 需求与文档覆盖

- 用途/API：`Message from="user|assistant|system"` 组合 Header、Content、Actions、Copy；Content 接收节点，Markdown/附件/状态继续组合原子，不创建消息协议。Root article，角色只控制身份与对齐；Content 默认 plain，bubble/material 显式启用共享材质，普通助手正文不增加卡片。
- Copy 接收明确 value，沿用 Button/ref/render/事件与取消语义，复制有成功或失败反馈；内容变化不显示旧内容的复制状态。
- 文档：最小助手Markdown+复制、用户附件、状态与重试动作；逐部件参数与npm/shadcn实际闭包。Agent只在任务选中时消费小fixtures，新会话仍空，导航/页头/消息拆为真实视图职责。

### Message 交付验证

- [x] API/types、根与 Pro npm 子路径、shadcn 实际 16 文件闭包、主题 CSS、中文文档与四份真实 TSX、参数、A–Z 与路线图完成。
- [x] UI/Playground/site typecheck、目标 lint/format、增量 UI/site build 通过；Markdown 含四份 TSX 与参数，llms 同步。
- [x] 同一消费项目真实安装独立文件名 tgz 与官方 shadcn message；npm/ref 与安装源码一起通过 TypeScript、Vite/Tailwind 编译。
- [x] Edge 任务选择显示两条消息、附件、Markdown 与代码；Message.Copy 成功且剪贴板内容与完整 Markdown 一致；新会话消息清空、title/current 复位；pageErrors 为空。
- [x] Sol CR 修正 Content 的隐式用户气泡，改为 plain/bubble/material 共享材质；Copy 事件取消/ref/value 状态、拆分后的 Agent 共享状态无新增阻断。
- [x] 材质修正后稳定截图实际查看：用户气泡尺寸适中、附件与正文清楚；助手正文、列表和代码完整可读。
- [x] `125e292` commit/push 完成，远端 main 与本地 SHA 一致。

## Conversation 需求与文档覆盖

- 用途/API：Root、Content、ScrollButton 负责单一 viewport、追加时跟随底部、上滚后停止跟随和显式回底；初始位置 end/preserve。Content/viewport refs 都保留，消息由调用方提供稳定 key。
- 内核：use-stick-to-bottom 1.1.6，MIT/React 19 peer 已核对，使用安装版本 hook，Base UI useRender 合并 refs；不另写滚动引擎，自动跟随即时，显式回底尊重减少动态效果。
- 文档：最小对话、动态追加、保留初始位置；各部件独立参数，viewportProps 说明真实滚动 ref/事件归属。Agent Main panels 接入并删除被替代的私有消息布局。

### Conversation 交付验证

- [x] 点式 API/types、npm 根/pro 子路径、shadcn 16 文件唯一闭包与主题 CSS、三个真实 TSX、逐部件参数、A–Z 与路线图同步。
- [x] UI/Playground/site typecheck、目标 lint/format、UI/site build 通过；导出 Markdown 与 llms 包含实际例子和参数。
- [x] 独立文件名 tgz 与官方 shadcn 安装均完成，同一消费者 npm/ref 与安装源码通过 TypeScript、Vite/Tailwind build。
- [x] Edge：Agent 单 viewport、Main overflowY=hidden；动态例贴底追加后继续跟随，上滚180px后追加仍保持 scrollTop=327；显式回底生效。preserve 初次挂载 scrollTop=0，回底后413/max416。两张截图已实际查看。
- [x] Sol CR 无源码阻断；preserve 文案明确不保存或恢复任务位置，未把静态 Agent 内容无溢出当成滚动行为证据。
- [x] `eed3f7f` commit/push 完成，远端 main 与本地 SHA 一致。

## PromptInput 需求与文档覆盖

- 用途/API：Root 是原生 form，阻止页面导航后调用 onSubmit；Textarea 保留原生输入值、name、ref、表单、禁用与只读能力，普通 Enter 请求提交，Shift+Enter 换行，IME 期间不提交，外部可取消默认键盘动作。Footer/Tools/Actions 只布局；Submit/Stop 组合 Button，不自建任务状态。
- 组合：`<PromptInput onSubmit={…}><PromptInput.Textarea name="prompt" value={draft} onChange={…}/><PromptInput.Footer><PromptInput.Tools>附件/模型入口</PromptInput.Tools><PromptInput.Actions><PromptInput.Submit/></PromptInput.Actions></PromptInput.Footer></PromptInput>`。草稿、附件、运行与停止由调用方受控。
- 材质：Root 是唯一真实表面，默认 glass、可选 flat/material；内部 Textarea 复用提取后的 Control，不再绘制第二层表面。焦点使用共享 useControlFocus。
- 文档：最小输入/提交结果，受控生成与停止，本地文件选择/移除，disabled/readOnly 与原生表单能力；每个部件单列参数。Agent 接入本地草稿、发送、停止与附件，不做上传服务或模型调用。

### PromptInput 交付验证

- [x] 点式 API/types、根/pro npm 入口、shadcn 18 文件闭包与主题 CSS、四份真实示例、七部件参数、A–Z 与路线图同步。
- [x] Textarea 提取内部无表面 Control，保留原 Field/ref/resize 逻辑；Agent 的草稿、文件和定时生成在小 hook 中管理，新会话清空，停止保留已有消息。
- [x] UI/Playground/site typecheck、目标 lint/format、UI/site build、Markdown/llms 与同一消费者的 npm/shadcn 安装、TypeScript/Vite build 通过。
- [x] Edge：单个原生 textarea、无内层 textarea-surface；Shift+Enter 换行，IME Enter 不提交，普通 Enter 发送并显示 Stop，停止后保留消息。附件悬停后真实点击移除，文件状态清空；新会话清空消息和草稿。浅色稳定截图已实际查看。
- [x] Sol 窄 CR 无阻断；未为既有 Attachment 的悬停显示行为修改产品。主题菜单脚本超时，暗色与 Textarea 文档回归未计为本轮通过项。
- [x] `88cb69c` commit/push 完成，远端 main 与本地 SHA 一致。

## ModelSelector 需求与文档覆盖

- 用途/API：保留 Combobox 的单选 items、value/defaultValue、onValueChange、disabled/name 合同；Trigger、Content、Search、List/Item、Group/GroupLabel/Collection、Empty 组合搜索与分组。名称、说明和能力标签由调用方用文字与 Badge 组合，不为静态文字新建部件。
- 模型数据属于调用方，组件不持有模型目录、联网验证或供应商配置。Agent 使用明确的本地演示模型，选中值实际影响触发器与后续回复。
- 文档覆盖：最小选择与真实选中结果、分组/说明/能力标签与搜索、受控/禁用/空搜索结果；各公开部件单列参数，真实安装闭包复用 Combobox 与 Button。

### ModelSelector 交付验证

- [x] Root 单选合同、点式部件和类型、根/pro npm 入口、20 文件唯一 shadcn 闭包与主题 CSS、三份真实 TSX、逐部件参数、A–Z 与路线图同步。
- [x] UI/Playground/site typecheck、目标 lint/format、UI bundle/registry 通过；本地真实 Markdown 与 llms 路径返回200且含示例/参数。独立文件名 npm tgz 和官方 shadcn 安装后，同一消费者的 npm/ref 与安装源码通过 TypeScript；公共构建链未改，本轮未重复完整 site/消费者 Vite build。
- [x] Edge：先输入草稿，再搜索并选 Lumen Reason，触发器更新、草稿原样保留、弹层关闭；发送后回复消费该模型名并正常完成。一张稳定截图已实际查看。
- [x] Sol 窄 CR 无阻断，模型目录由调用方提供，不增加供应商协议或纯文字部件。
- [x] `262187d` commit/push 完成，远端 main 与本地 SHA 一致。

## ToolCall 需求与文档覆盖

- 用途/API：组合 Accordion 与 Status，展示工具名称、等待/运行/完成/失败/取消，以及可展开的真实输入输出；Root 支持 open/defaultOpen/onOpenChange，Trigger 保留键盘与按钮行为，Content 复用 Panel，Input/Output 复用 CodeBlock 的代码、语言、复制与滚动能力。
- 不执行工具、不解析调用协议，也不根据状态强制展开。错误说明与重试属于调用方，可在 Content 组合 Alert/Button。Agent 的发布资料场景消费小型已完成 read_file 记录；普通输入不被迫运行工具。
- 文档覆盖：已完成输入输出、状态与失败重试、受控展开；每个部件独立参数与真实 npm/shadcn 闭包。默认使用已有 Accordion 表面，不新建浮层、焦点或代码内核。

### ToolCall 交付验证

- [x] Root/Trigger/Content/Input/Output 点式 API/types、根/pro npm 入口、26 文件唯一 shadcn 闭包与主题 CSS、三个真实示例、逐部件参数、A–Z 与路线图同步。
- [x] UI/Playground/site typecheck、目标 lint/format、UI build/registry；本地 Markdown/llms 返回200，含可操作的重试与受控展开示例。真实新 tgz 与官方 shadcn 安装完成，同一消费者 npm/ref 与安装源码通过 TypeScript；未重复完整 site/Vite build。
- [x] Agent 发布说明消息实际消费已完成的 read_file 记录。Edge 展开核对 release-notes.md 与 bun run build，折叠/再展开后内容完整，aria-expanded 正确。一张稳定截图已实际查看。
- [x] Sol 窄 CR 无阻断；重试与状态在示例调用方，不进入组件或 Agent runtime。
- [x] `e14d242` commit/push 完成，远端 main 与本地 SHA 一致。

## Sources 需求与文档覆盖

- 用途/API：Root 有序来源列表，Item 显示标题、摘要、编号与当前项；复用 Button 的实际 ref/render/事件与共享焦点，不管理来源数据或选择状态。默认 flat 项，结构层不增加玻璃；链接由调用方显式 render 组合。
- Agent：来源按钮选择后在 AppShell.Aside 阅读本地原文，关闭回到消息；原文不跳转外部页面，任务切换清空当前检查对象。仅持有少量实际消费的来源 fixture，不做文档服务或导航协议。
- 文档覆盖：最小来源列表、选择后原文阅读、显式链接/禁用能力；Root/Item 独立参数，真实安装闭包复用 Button。

### Sources 交付验证

- [x] Root/Item 点式 API/types、根/pro npm 入口、16 文件唯一 shadcn 闭包与主题 CSS、三个真实 TSX、独立参数、A–Z 与路线图同步。
- [x] UI/Playground/site typecheck、目标 lint/format、UI bundle/registry；Markdown/llms 返回200且含实际例子。新 tgz/官方 shadcn 真实安装后，消费者 npm/ref/render 与安装源码通过 TypeScript。
- [x] Agent 当前来源单一 owner，来源选择后在 Aside 阅读本地原文，切换任务关闭。Edge 核对两份原文切换、关闭后两条消息保留、重新打开正常；稳定截图已实际查看。
- [x] Sol CR 修正默认 Button 主色继承，改 color=default 后实际来源行中性灰，无逐行品牌色；其余 ref/render/状态边界无阻断。
- [x] `38b051c` commit/push 完成，远端 main 与本地 SHA 一致。

## Artifact 需求与文档覆盖

- 用途/API：Root 复用 Tabs 管理 preview/source；Header 组合标题与动作，ViewSwitcher 提供真实标签切换，Preview 接受调用方的只读预览，Source 复用 CodeBlock 的源码与复制。Download 复用 Button，接收 content/filename/mimeType，支持取消事件与禁用，触发下载后异步释放 Blob URL，卸载清理未释放资源。
- Agent 的检查对象改为 source/artifact 联合值，只使用一个 AppShell.Aside。发布说明的 Markdown 产物可预览、查看源码、复制和下载；不增加编辑器、文件树、diff 或执行 HTML 的能力。
- 文档覆盖：Markdown 预览/源码/复制/下载，受控切换，JSON 等文本产物；各部件独立参数，真实 Tabs/CodeBlock/Button 安装闭包。

### Artifact 交付验证

- [x] 六部件点式 API/types、根/pro npm 入口、29 文件唯一 shadcn 闭包与主题 CSS、两个实际完整示例、独立参数、图标/A–Z 与路线图同步。
- [x] UI/Playground/site typecheck、目标 lint/format、UI bundle/registry；Markdown/llms 返回200且含预览与受控 JSON 示例。新 tgz/官方 shadcn 真实安装，消费者 npm/ref/panelRef 与安装源码通过 TypeScript。
- [x] Source/Artifact 共用一个联合检查对象与 Aside；发布资料产物使用同一份 releaseSummary 进行回复、预览、源码与下载。
- [x] Edge：默认 Markdown 预览，源码复制与完整175字符fixture精确一致；下载文件名 release-summary.md，文本与fixture精确一致且含 bun run build；切回预览、关闭后两条消息保留。窄检查器截图已实际查看，标题、标签和正文间距正常。
- [x] Sol 窄 CR 无阻断；复用 Tabs/CodeBlock、Download 保留取消与禁用语义，异步回收 URL 并在卸载清理。
- [x] `8b400df` commit/push 完成，远端 main 与本地 SHA 一致。

## ToolConfirmation 需求与文档覆盖

- 用途/API：Root 使用 Card 表面与 caller 提供的 pending/processing/allowed/denied；Header 显示动作标题、说明与 Status，Content 放真实参数，Actions/Allow/Deny 组合真实按钮。状态单一 owner，处理或已决定时内置按钮禁用；组件不执行动作、不保存权限。
- Agent 发布说明包含一次模拟发送到团队频道的请求；允许/拒绝只更新本地确认结果并追加可读反馈，已有消息、工具输出和产物始终保留。普通输入仍直接完成，不强迫确认。
- 文档覆盖：实际允许/拒绝、processing、取消事件/禁用、只读已决定状态；每部件参数与 Card/Status/Button 的真实安装闭包。

### ToolConfirmation 交付验证

- [x] 六部件点式 API/types、根/pro npm 入口、21 文件唯一 shadcn 闭包与主题 CSS、三个真实示例、逐部件参数、A–Z 与路线图同步。
- [x] UI/Playground/site typecheck、目标 lint/format、UI bundle/registry；Markdown/llms 返回200，真实新 tgz/官方 shadcn 安装后消费者 npm/ref 与安装源码通过 TypeScript。
- [x] Edge 先拒绝：denied/已拒绝，反馈明确保留发布摘要与产物；切任务复位后允许：allowed/已允许，显示本地模拟发送完成。产物按钮一直存在，非本地请求0。一张稳定截图已实际查看。
- [x] Sol 窄 CR 无阻断；非pending按钮禁用，hook确认当前记录防重复反馈，不执行真实动作。
- [x] `cda13e1` commit/push 完成，远端 main 与本地 SHA 一致。

## Question 需求与文档覆盖

- 用途/API：Root 组合现有 Form、Card 和 Base UI Fieldset（输出原生 fieldset 并同步内部 Field 的 disabled）；status 由调用方持有 pending/answered，已答复时禁用字段与提交，Form 校验通过才调用 onFormSubmit，不导航页面。Header、Content、Actions、Submit 各自负责结构/实际提交。
- 单选、多选、文本直接组合现有 Radio、Checkbox、Textarea 与 Field，不为原子控件重复定义属性 API；必填与错误使用现有 Form/Field。已答复文本摘要由调用方放在 disabled fieldset 外便于选择复制。
- Agent 的资料核对场景提供一次单选补充问题，提交后追加与选项匹配的明确答复，原消息与来源保留。
- 文档覆盖：必填单选与内联错误、多选及最少一项校验、文本与只读答复；五部件独立参数，真实 Form/Card/Status/Button 安装闭包。

### Question 交付验证

- [x] 五部件点式 API/types、根/pro npm 入口、22文件唯一 shadcn 闭包与主题 CSS、三个真实示例、独立参数、A–Z 与路线图同步。
- [x] UI/Playground/site typecheck、目标 lint/format、UI bundle/registry；Markdown/llms 返回200。新 tgz 与官方 shadcn 安装后，消费者泛型回调、form/button ref 和安装源码通过 TypeScript。
- [x] Edge：空提交显示 Field 错误且两条消息保留；选择“输入与提交”后追加对应答复并保留来源。答复后点击另一 Label、聚焦后 ArrowUp 均不改变选中或三条消息；按钮 disabled，Radio 同步 aria-disabled/data-disabled。一张稳定截图已实际查看。
- [x] Sol CR 修正原生 fieldset 无法向 Radio span 传递禁用的问题，复用 Base UI Fieldset/Field 上下文；不增加控件包装 API 或自建禁用状态。
- [x] `f4abc86` commit/push 完成，远端 main 与本地 SHA 一致。

## Plan 需求与文档覆盖

- Root/Actions 复用 Card，Header 使用调用方提供的百分比组合 Progress，List/Step 输出有序步骤和共享 Status；不推导完成比例或调度任务。
- Step.title 接受 ReactNode，直接组合 Textarea；修改回调与执行 Button 分别由调用方持有。文档覆盖状态/进度与实际编辑/本地完成两条路径，五部件参数独立。
- Agent 发布说明展示读取记录、整理摘要、核对交付三条有依据的完成步骤；普通发送不强制经过计划。

### Plan 交付验证

- [x] 五部件点式 API/types、根/pro npm 入口、22文件唯一 shadcn 闭包与主题 CSS、两个真实示例、独立参数、A–Z 与路线图同步。
- [x] UI/site typecheck、目标 lint/format、UI bundle/registry；实际 Markdown/llms 返回200，含完整TSX与参数。新 tgz/官方 shadcn 真实安装后，消费者 npm/ref/ReactNode标题与安装源码通过 TypeScript。
- [x] Edge 文档真实编辑：步骤改为“检查本地交付”，点击本地完成后值保留、只读、进度100%、步骤completed；修改与执行分别处理。
- [x] Sol 窄 CR 无阻断，组件不推导进度、不调度任务，沿用 Card/Progress/Status 和调用方输入。
- [x] Agent 三个步骤均有具体完成依据，进度100%；Edge亮色整页截图已实际查看，计划、工具与发布说明上下文正常。
- [x] `305ef80` commit/push 完成，远端 main 与本地 SHA 一致。

## Agent 失败重试与最终验收（2026-11-03）

- [x] 资料核对包含可达的失败 search_docs；展开后可真实点击重试，本地状态依次 failed、running、completed，成功输出说明补充检索恢复并读取两份资料。原问题、两条来源与两条消息保留，失败文案明确已核对内容不丢失。
- [x] 重试使用单 timeout，重复点击有 guard，reset/任务切换/卸载清理；Sol CR 核对清理与消息保留，并修正文案与来源已存在的叙事冲突。浏览器未单独复测重试中切任务的竞态。
- [x] Edge 1440×1000 亮色发布说明、暗色新会话及暗色有内容发布说明截图均实际查看，正文、代码、工具与确认卡片可读。暗色通过实际外观控件切换，关闭浮层后草稿与 textarea DOM 节点保持；页面没有 Dashboard 导航或业务内容。
- [x] 追问提交、允许/拒绝、来源原文、产物预览/源码/复制/下载、IME/换行/发送/停止、模型与本地附件的实际操作证据见各组件记录；最终不重复整套视口与主题矩阵。此前未完成的 Textarea 文档页回归没有计为通过。
- [x] 全仓 typecheck、lint、format:check 与按依赖顺序完整 build 通过；appearance 测试 2 pass。真实 npm/shadcn 消费者 TypeScript 与 Vite/Tailwind build 通过。构建仅有既有模块指令、CSS 与 chunk 警告。
- [x] 截图、浏览器 JSON、构建日志和消费者均留在临时目录，不入库。最终提交仅包含 Agent 本地重试与本任务记录；提交/push 后核对工作区与远端 main。

## Sidebar 收缩模式与图标几何修正

- 需求：图标轨道中的 Header/Content/Footer 项与 Trigger 使用统一 40×40 几何，在默认64px轨道中左右各12px；分隔线不参与宽度计算。展开与收起共享固定图标列，图标中心X不变；展开保持轻量导航。保留 Item 的名称、ref、render、事件、disabled 和 active。
- 公开组合：`<Sidebar collapseMode="icon|hidden|none" collapsed={collapsed} onCollapsedChange={setCollapsed}>…</Sidebar>`；默认icon，hidden完全隐藏但保留内容状态，none保持展开且内部Trigger禁用。hidden由侧栏外按钮更新同一状态恢复，不加Provider或另一份状态。
- 材质与范围：结构沿用 sidebar 语义背景，导航行沿用轻量hover/active，图标名称提示复用Tooltip；不添加逐行玻璃、路由、移动端或持久化。
- 文档覆盖：最小图标模式展示名称tooltip和方形按钮；三模式实例解释hidden外部恢复与none；长列表展示固定头尾和禁用项；链接render实例阻止实际跳转，参数列出CSS宽度变量与受控规则。
- 验证：按用户最新要求停止本轮浏览器截图与点击验收，仅做本项types/lint/format与registry闭包静态检查，不重复安装矩阵。实际几何、Tooltip、hidden回填/焦点和none交互不计为已验。

### Sidebar 本次交付检查

- [x] 三模式、固定图标列、统一方形操作、非占宽分隔线、图标Tooltip与hidden保持挂载/inert已实现；Agent显式沿用icon模式和原受控状态。
- [x] 中文四章文档、真实三模式/外部恢复/长列表/不跳转链接示例、逐部件参数和CSS宽度变量说明同步。
- [x] UI/site/Playground typecheck、目标lint和format通过；registry生成后22个文件目标唯一，含Tooltip与浮层依赖及主题CSS；实际Markdown含完整示例和参数。
- [x] Sol窄CR通过；已核对安装版Base UI的Tooltip禁用合同只禁用提示，真实按钮disabled仍由Item属性控制。
- 本轮浏览器验收按用户要求停止，未报告几何实测、视觉、点击或焦点验收通过；不重新执行安装消费矩阵或全站build。AGENTS与Skill的验收规则同步为本次明确要求才安排Agent浏览器操作，静态检查照常。

## Agent 结构表面与背景调整（2026-11-03）

- [x] 根据用户反馈的侧栏厚重边缘与暗色背景不足，公共材质新增独立 edge 控制。Sidebar/PageHeader 保留 Panel 填充与模糊，关闭整圈边缘、内高光与投影，移除 Sidebar 右侧装饰线；保留收缩几何和交互。
- [x] Card 提供 shadow 覆盖，既有默认值不变；Agent 检查器关闭外部投影，仍保留材质边缘。相关中文文档、参数与 AGENTS 规则同步。
- [x] 渐变按侧栏、页头、输入区和检查器定位，颜色来自主题，暗色提高底层强度；正文使用较弱背景，不修改组件填充来掩盖底图问题。
- 验证范围：类型、lint、格式、构建与 registry 静态闭包。视觉依据来自用户反馈，未安排浏览器、截图或点击验收，未将静态结果视为视觉通过。

## ToolCall 展示预设扩展（2026-11-05）

- [x] 独立 `@lorelum/lumen-ui-tool-presets` 提供 Read、Edit、Command 和 custom 适配；主包只新增 renderLabel，Group、Item 和 Conversation 共用。主包与 shadcn 闭包没有 Pierre 依赖。
- [x] Read 行内文件名、完整路径提示和可访问文本，详情只显示内容；Edit 使用 Pierre FileDiff，多文件和 before/after 共用解析统计；Command 不重复输入 JSON。保留工具原始状态与宿主自定义。
- [x] Agent Demo、文档真实 TSX、参数与扩展安装说明同步；规范写入 AGENTS 与组件 Skill，设计见 [tool-presets](redesign/tool-presets.md)。
- [x] 56 项 Pro/扩展测试、全仓类型、lint、格式、完整顺序构建和 6 个 Pro registry 闭包检查通过。Markdown HTTP 返回完整示例与参数。
- [x] 独立 tgz 经 npm 安装到隔离消费者，TypeScript 与 Vite/Tailwind 构建通过。Bun 对未发布 peer 的本地 tgz 组合尝试 registry 解析而报 404，因此隔离安装验证使用 npm；未执行发布。
- [x] Sol 审查发现的截断 Git 文件头误算零增删已修复并回归，合法改名和 mode-only 保留。完整路径进入可访问文本；Tooltip 仍是悬停入口。
- 验证限制：未操作浏览器、截图或点击，未报告视觉、动画或实际辅助技术朗读通过。构建有既有 CSS、module directive 与 chunk 大小警告。

### 工具预设文档专区

- [x] 独立侧栏分区包含接入、Command、Edit、Read；扩展安装、Tailwind 扫描与 Hook 参数集中在接入页，ToolCall 保留通用插槽说明和专区链接。
- [x] 7 个真实 TSX 示例分别展示内容、空结果、patch、多文件快照、命令结果、失败记录和自定义输出；各页保持四章与专属参数表。
- [x] 站点类型与构建、全仓 lint/格式通过；4 个 Markdown 地址返回 200 并展开完整 TSX 和参数。Sol 静态复核通过，未进行浏览器验收。
