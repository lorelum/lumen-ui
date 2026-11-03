# 双 Demo 实施、迁移与交付

实施按用户可操作的结果分批。每批先做一条真实路径，再把稳定的 UI 责任抽成 Pro；抽取后 demo 应直接使用公共入口。不能先把所有候选 Pro 建成空壳，等最后才填页面。

## Dashboard 要变成什么

Dashboard 定位为团队项目运营面板，与 Agent 工作台共享应用骨架和基础交互，但不引入 Agent 任务语义。保留概览、项目、成员三页，数据统一属于 Northstar 虚构团队；两套 demo 的文案与资产可以一致，业务 store 不互相依赖。

它的质量目标不是增加更多卡片，而是让用户从“团队现在怎样”自然进入“哪一个项目需要处理”。概览回答进展与风险，项目页承担搜索筛选和批量操作，详情承载编辑，成员页回答分工。每页只有与目标相关的主要操作。

### 已观察到的具体问题

| 代码事实                                                                                                     | 影响                                                                  | 建议                                                                 |
| ------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------- | -------------------------------------------------------------------- |
| `use-dashboard.ts` 一次返回 projects/tasks、page、filter/sort、selected、dialog/detail、notice 及所有 setter | 项目表格与详情获得整个 DashboardModel；页内变化和领域更新缺少明确边界 | 事实数据和命令集中，列表/编辑/概览各读窄selector；路由迁到app        |
| `DashboardExample` 在概览和项目页都渲染整个 ProjectTable，自己按 page 切页面                                 | 概览与项目页职责重叠，页面是大组件的条件分支                          | 概览只显示少量需要处理的项目与“查看全部”；项目页拥有完整列表         |
| ProjectTable 自行计算 allSelected、改 Set，已有 Table 另提供 useTableSelection                               | 表格选择规则在页面再写一份，筛选后边界难以维护                        | 复用现有 selection helper，明确选择范围和批量目标                    |
| 表格的项目名称使用原生 button 与 `cursor-pointer`                                                            | 绕过公共动作光标和焦点外观                                            | 用 Button clear/render 真实触发器，不用CSS补交互                     |
| ActivityChart 已用 Chart/Recharts，但图例是静态 span，日期范围在页面 slice                                   | 不是自研图表问题；图例不可切换，时间范围含义需明确                    | Chart.Legend真实控制系列可见性；图表范围由overview派生数据提供       |
| ProjectDialog 是原生 form、自持 error、默认日期硬编码，取消保留部分草稿                                      | 与既有 Form/Field、DatePicker 能力及取消语义不一致                    | 使用 Form/Field校验；新增草稿按明确生命周期重建，取消不保存          |
| App 自持全局 overlay DOM ref 并向图表/表格/dialog传递                                                        | 已有最近Provider portal能力仍由页面手动穿透                           | 验证共享portal后移除overlay参数和ref；特殊容器有真实需要时才显式传入 |
| 侧栏用原生 aside/nav/a 组成，桌面与移动导航各自存在                                                          | 不等于错误，但折叠/活动/移动布局只在此demo可用                        | 提炼Sidebar的公共UI行为，项目导航数据与链接留Dashboard               |

指定路径未发现旧 Button variant、DropdownMenu 或平铺 Select API，不能把“旧 API 大迁移”作为本轮工作名义。Table、Chart、Dialog、Select 已有的组合应保留；重构清除重复规则与不规范接入，不能倒退成手写缩水组件。

### 逐页布局与操作

固定侧栏为工作区、概览、项目、成员、底部设置；当前页用 active 语义，收缩模式用图标与 Tooltip，移动模式用 Drawer。页头固定，包括导航开关、面包屑/当前页、全局项目搜索与外观入口；常用页面操作放 PageHeader，不能每一层都放“新建项目”。main 是唯一页面滚动区，表格只有真实横向溢出时产生内部横向滚动。

概览从四个等权指标改为一条主要摘要加三项可解释指标：进行中的项目、需要关注、按期完成、当前待办。数值来自同一项目与任务数据，不塞与操作无关的百分比趋势。点击“需要关注”进入带筛选的项目页；没有可解释跳转的指标保持静态。中部为完成趋势 Chart 与我的待办；图例可切系列，切日期范围真实更新数据。底部只列 3 个需要关注的项目，用 Button 打开详情，提供“查看全部项目”。零待办显示 Empty，不造假折线填空。

项目页用 PageHeader 的“新建项目”为主操作，下面为全部/进行中/已收藏 Tabs、搜索和状态/负责人/截止日期过滤。FilterBar 显示已应用条件与一键清除；搜索、筛选、排序进入 URL search，前进后退恢复视图。范围改变回第一页，数据不因过滤丢失。表格使用真实 Table，名称和状态列保持可读，宽度不足横向滚动；首版用 24 项示例数据、每页 8 项，使分页可实际操作。行菜单提供详情、收藏/取消收藏、标记完成；不是空的更多按钮。

批量选择范围为当前页可选项目；跨页不默认全选，筛选/分页改变后清除选择并用非打扰状态说明“已清除当前选择”。如果用户已选项目被外部更新移除，也从选择中移除。批量标记完成明确列数量，只影响所选 ID；运行后更新概览和成员分工。不能用重置全部数据来恢复单项操作。

项目详情使用 Drawer，标题与操作固定，正文滚动。分“概览”“任务”“活动”Tabs；只有真实数据与操作的分组才显示。概览可修改负责人、状态、截止日期；编辑表单草稿与保存值分离，保存后所有页面读取新事实数据，取消不写回。任务分组复用 Checkbox/Progress；活动为预置事件加本次交互产生的变更记录，无需通用 Timeline Pro。关闭回到触发的行按钮，删除选中记录后焦点落在列表标题或相邻项。

新建项目使用 Dialog、Form/Field、Input、Combobox负责人、DatePicker日期；名称必填，日期与负责人校验落在字段下。打开新建时建立干净草稿；取消关闭并丢弃，创建成功后进入项目页并定位新行，显示 Toast。只在创建/保存失败的确有模拟场景时显示提交错误，不用随机失败制造测试流程。

成员页按成员展示负责项目、待办与可用状态，默认紧凑列表，可筛选姓名与角色；成员卡点击打开只读分工 Drawer，项目链接跳对应详情。不提供邀请、移除成员、角色权限等没有真实后续行为的入口。已有 MemberAvatar 和 ProjectStatusBadge 可保留为业务展示组合，不必升级 Pro。

Dashboard 设置仍是应用组合，复用主题控件与表单原子；不做一套与 Agent 不同的主题状态。页内空态、无筛选结果与加载失败分开：无数据引导创建，过滤无结果提供清除，真实导入失败提供重试。演示初始数据是同步的，不闪无意义 skeleton。颜色与材质全部来自公共配方，页面不偷偷覆盖 Button/Select/Badge 的视觉。

### 旧文件与责任迁移

| 旧入口/状态                                                         | 去向                                             | 删除/切换条件                                                  |
| ------------------------------------------------------------------- | ------------------------------------------------ | -------------------------------------------------------------- |
| `src/app.tsx` 里的Dashboard组装、sidebar state、grid壳、overlay ref | app/App+Router；DashboardDemo；Sidebar/AppShell  | 两demo入口可用后删除旧大App，不留两套入口                      |
| `use-dashboard.ts` 的 readPage/hashchange                           | app/router.tsx                                   | 旧hash一次兼容重定向验证后删除旧监听                           |
| `use-dashboard.ts` 的projects/tasks/update/create/complete          | dashboard-session+project命令                    | 页面均从session读写后删除旧hook及DashboardModel类型            |
| query/tab/status/sort/filteredProjects                              | URL search + project-query + use-project-list    | 项目页、概览各取所需数据，禁止复制filter实现                   |
| selected/createOpen/detailsId/notice                                | 当前列表选择；editor草稿；route-local详情；Toast | 明确owner后删全局setter穿透，保留合法空态与反馈                |
| `views/DashboardExample.tsx`                                        | DashboardDemo+三个Page                           | 路由完成装配后删除page条件大视图                               |
| `views/layout/WorkspaceSidebar.tsx` 的壳/折叠/移动导航              | Sidebar Pro + DashboardNavigation数据组合        | 两demo验证完成后删除旧桌面/移动重复布局                        |
| ProjectTable 的原生项目button、手算allSelected                      | Button+useTableSelection；页面只供keys/回调      | 保持详情打开与键盘焦点行为，删旧选择逻辑                       |
| ActivityChart的自写图例                                             | Chart.Legend和overview系列可见状态               | 保留既有AreaChart，不建立另一图表引擎                          |
| ProjectDialog表单与错误                                             | Form/Field + use-project-editor草稿              | 取消/重开/保存失败各验证后删旧error状态                        |
| overlay沿所有view透传                                               | 最近LumenProvider portal                         | 实际打开图表Select、Dialog和Dropdown验证主题/位置后删ref与参数 |
| model/demo-data、projectProgress、状态标签                          | 对应model模块继续拥有                            | 按真实责任搬迁，不为目录统一删除有效规则                       |

不保留“新页面调用旧 useDashboard”的永久适配层；可在一个提交内逐页切换，但每批完成时须明确剩余调用，最后删除旧 hook。迁移不能同时改表格领域规则、改名所有字段和重做主题，以免失去可比行为。

## 原子自然覆盖

覆盖用来检查组件是否在真实任务中发挥作用，不作为集齐52个的指标。

| 用途           | Agent demo                                                                                         | Dashboard demo                                                                      |
| -------------- | -------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| 导航/布局      | Button、Tooltip、Drawer、Dropdown、Accordion、Separator、ScrollArea、Breadcrumb                    | 同一组，通过不同页面结构验证                                                        |
| 输入/选择      | Textarea、Input、Combobox、Select、Radio、Checkbox、Field、Form、Switch                            | Input、Combobox、Select、DatePicker、Calendar、Radio、Checkbox、Field、Form、Switch |
| 文件/资料      | Attachment、Dropzone、Image、Citation、Popup、CodeBlock、Markdown                                  | 项目资料可用Attachment；没有文件操作就不加Dropzone                                  |
| 状态/反馈      | Status、Spinner、Shimmer（短阶段文字）、Alert、Empty、Skeleton（真实异步资源）、Toast、AlertDialog | Status、Progress、Empty、Alert、Toast、AlertDialog；Skeleton仅真实加载              |
| 数据/内容      | Avatar、Badge、Card、Tabs；Plan复用Progress，引用预览复用HoverCard（确需悬停摘要时）               | Table、Pagination、Chart、Progress、Avatar、Badge、Card、Tabs                       |
| 外观与演示设置 | 现有主题控制中按真实需求用Toggle、Slider；无意义参数不露出                                         | 同一宿主控件                                                                        |

TokenCounter 在无可信计数时不显示；NumberInput、Cascader、ColorPicker 等不为覆盖率塞入任务流程。若后续真实设置需要数值、分类路径或自定义颜色，再采用它们。没有成熟内容或行为的控件不在主demo增加“组件样板墙”。

## 包、Registry 与文档

### npm 子路径

公共源码在 `packages/ui/src/pro/<name>.tsx`，内部模块放同名子目录。主入口只导出点式根和公开类型；与现有原子一致，不导出 ToolCallSummary 等平铺兼容值。

拟议 `packages/ui/package.json` 增加一个独立命名空间：

```json
{
  "./pro/*": {
    "types": "./dist/pro/*.d.ts",
    "import": "./dist/pro/*.js"
  }
}
```

Vite 在现有components扫描旁增加pro直系TSX扫描，生成 `pro/name` entry；不将内部子目录全部变成入口。声明构建已include src，仍需核对生成 `dist/pro/name.d.ts` 及内部相对类型引用。React/ReactDOM继续peer，不绑定router、SDK、runtime或站点。CSS继续由既有chunk CSS导入插件处理；第三方CSS如需要必须进入包文件与registry，不要求用户从playground私有路径补样式。

构建顺序保持 theme→ui→playground→site。组件包消费检验用真实tgz，在无workspace alias、无历史dist的隔离React项目安装，导入一个原子和一个Pro，验证亮暗、portal和可运行交互。构建/打包不等于发布；不得运行npm publish或改变私有仓库边界。

### shadcn 文件闭包

首个 Pro 交付时在 `scripts/registry/items/pro.ts` 登记真实条目，`build.ts` 合并生成；保留现有原子条目。名字采用公开组件 kebab-case，例如 `prompt-input.json`，因为与原子无冲突；若后来出现冲突，必须先对齐公开命名，不悄悄覆盖条目。

条目显式列出 Pro 主文件/内部文件、原子依赖与 Pro 依赖。生成时合并实际文件闭包与运行依赖并按目标路径去重；不把所有52个原子塞进每个Pro，也不假设消费项目已安装原子。沿用现有Registry schema能力，不先建立通用包管理器。新增 `registrySources` 包含Pro内部模块，使开发监听能重建。

Pro安装目标为组件别名下的 `ui/pro/`（使用既有 `@ui` 目标规则），如 `@/components/ui/pro/prompt-input.tsx`；原子仍在 `ui/`，主题仍走既有 `lib/lumen`。根文件 `../components/textarea` 需要重写为安装后的 `../textarea`，内部模块的相对层级同样根据真实目标处理；主题import仍指向现有Lumen入口。不得仅对根文件replace一次就宣称闭包正确。

最小验证是仅安装 `prompt-input` 和 `tool-call` 的两个空消费项目：所有相对import落到同次生成文件或明确依赖；theme、focus、form-control、CSS与`react-aria`等继承依赖完整。再安装一个依赖其他Pro的组合，确保同路径去重且不会覆盖用户业务文件。只检查JSON存在不够。

### Pro 文档与示例

新增真实Pro后建立 `apps/site/content/docs/pro/` 分区，按英文A–Z排列，仅加入已交付页面。每页保持“安装、用法、示例、参数”四个二级标题；点式每个公开部件分别列参数。ComponentInstallation需识别Pro的包子路径和shadcn本地路径，不能仍生成 `components/prompt-input`。

| 组件                  | 必须有的可操作示例                                             | 参数与说明重点                                                                  |
| --------------------- | -------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| AppShell/Sidebar      | 固定页头和main滚动、折叠、窄屏Drawer、真实导航选中             | mode/defaultMode/onModeChange、open/defaultOpen、render/原生链接、焦点恢复      |
| Conversation          | 流式跟随、用户滚离、回到底部、加载旧项保持锚点                 | 真实viewport ref、scroll回调、跟随与内容keys；不把消息API伪装成必需             |
| Message               | 用户/助手、附件、代码/Markdown、复制/失败动作                  | role、内容slot、原生属性、动作回调由谁处理                                      |
| PromptInput           | 受控/非受控、IME与发送快捷键、附件读取、运行停止、错误保留草稿 | text/defaultText/onTextChange、onSubmit、Textarea常见原生属性、Submit与Stop区别 |
| ModelSelector         | 分组搜索、能力、禁用原因、受控选择                             | 模型值/列表、未知选中、空/加载/错、query和open属于何内核                        |
| ToolCall/Confirmation | 成功折叠、失败展开、等待决定、拒绝后结果仍可用、提交失败重试   | 展开状态与执行/决定状态分别由谁持有                                             |
| Sources/Artifact      | 引用定位、多来源、版本与预览/源码、复制下载                    | ID映射、内容slot、版本受控/默认值、未知格式、不运行HTML                         |
| Question/Plan         | 必填校验、已答复、停止后只读；步骤状态与折叠                   | draft vs submitted、controlled/default、状态来自宿主、不按计时推进              |
| FilterBar/DataTable   | 真筛选、清除、分页、选中范围、加载/空/错、批量操作             | 泛型filters、回调、Table原生语义和状态外置，未引数据引擎                        |

真实TSX位于 `apps/site/src/examples/pro/<name>/`，由现有glob同时生成preview与source；markdown插件扩展已支持组件标签所需的Pro路径，不新建第二套源文件。每页导出的Markdown与llms全文应含完整import、示例实现、安装命令和部件参数，不剩自定义标签。组件交付后才更新roadmap的已实现/待开发/依赖计数，本轮规划不提前挪入已实现。

## 同一应用、多入口与 iframe

现有站点 `apps/site/src/example.tsx` 直接引入 playground main，`apps/site/vite.config.ts` 有独立Dashboard HTML入口。沿用该模式，增加Agent HTML入口与明确的boot参数；两个入口调用同一个 `mountDemo({ kind })`，不靠feature自行猜路径。playground自身也提供两个HTML入口，以便开发、独立build和站点嵌入走同一初始化函数。根开发页是demo选择页，不复制页面实现。

`mountDemo` 在React之外创建该demo的session/runtime，注入对应Route provider；订阅hook用 `useSyncExternalStore`。React StrictMode重复安装/清理订阅不应dispose正在使用的session，应用owner在root卸载/页面退出/重置时统一dispose。切换demo入口是完整应用切换，先清理当前runtime；切换同demo任务则不卸载session。

站点首页首要展示Agent，提供“Agent工作台/Dashboard”切换，每次只挂载当前iframe，避免隐藏frame继续多份模拟。切换demo重建该demo的frame，周围说明“切换会恢复示例”；单demo内部任务/主题操作不刷新iframe。两个独立文档示例页保留完整demo和“独立打开”链接；当前Dashboard入口URL保持，Agent新增 `/examples/agent/`。不把整个demo变成只有preview截图的源码链接。

`ExampleFrame({demo})` 复用当前ready handshake，维护一个frame ref并验证origin、source与数据结构。切换iframe时旧source不再接受消息。子页面的`embed=1`同时要求真的被嵌入；父页发外观后只更新唯一Provider输入，不更改key、不重启runtime。独立访问时无parent控制，从本地偏好读取并显示外观控件；嵌入时隐藏内部重复外观控件，外层站点为唯一owner。

现有 AppearanceSettings 仅有preset/mode/color/radius；pointer是LumenProvider独立prop，因此需在共享外观合同显式增加pointer boolean、default与validator，并由两端同一类型消费，不能发出消息却没有实际接到Provider。旧本地偏好缺pointer时补默认true，message仅接受完整验证后的设置；不是复制一份主题状态到每个demo。公共亮暗、品牌色、圆角、preset与pointer都须实际同步，输入文本、当前任务、筛选、检查器选择与滚动位置保持不变。删除旧frame解绑监听，窗口卸载清理事件。

## 可玩阶段与依赖

### A：第一条任务闭环与共同骨架

先在应用内完成默认上线简报场景：空态→选择示例资料与虚构模型→发送→流式回复→停止/保留partial→完成→复制→续聊。任务列表能创建、切换和重命名；不同任务可独立运行。首条任务无需计划/追问/确认/文件树，避免首个版本被所有附加功能阻塞。

在同批实际页面里稳定输入、消息和滚动结构后，交付AppShell、Sidebar、PageHeader、Conversation、Message、PromptInput、ModelSelector。立即把Dashboard现有壳接到前三个Pro，使两种真实页面共同验证导航/滚动；Dashboard业务大hook可在D批迁移，不用为了共享壳先重写全部业务。

交付结果：用户能玩一条完整Agent任务，并切到保留原功能的Dashboard；首批Pro有包、registry和最小文档。验证亮暗与桌面宽/窄窗口，输入法、滚离底部、停止后无尾随文本、切任务持续运行和切主题不丢数据。保留响应式设计，不安排手机与移动端专项验收。

### B：结果检查与工具透明度

加入具名ToolCall、Sources、Artifact，提供文档修订和代码检查两个场景；消息卡用资源ID打开检查器，产物可以复制/下载/切版本。接入已验证Pierre版本，文件树、diff只读可操作；宽屏检查器、窄屏Drawer真实切换。文件/来源为空不占列。

交付结果：用户能从一项任务走到来源、原文件、修订结果与差异，并回到对话继续。Pro抽取只覆盖共同的工具/来源/产物展示，不把Inspector或整个工作台打包。此批完成对应包/registry/文档，不以demo里能显示代替安装成功。

### C：需要用户行动与可恢复失败

加入独立“需要补充”“外发确认”“资料不可用”场景，抽取Question、ToolConfirmation、Plan。代码场景的两个子任务留应用组合；公开摘要与计划可折叠。演示控制支持暂停/恢复、速度、重放；失败可重试本步骤，旧attempt可回看。停止waiting run后不能再提交旧确认，其他任务继续。

交付结果：用户能理解何时该自己做决定、拒绝会发生什么、失败在哪里以及怎样恢复。普通任务路径仍不多一步审批。没有真实外发或执行，仅预置模拟。

### D：Dashboard 业务与信息层级迁移

按前述逐页设计，拆useDashboard，重做概览/项目/成员与详情表单，删除迁移表中的旧路径。先将FilterBar提炼为可复用条件组合；只有列表工具栏/选择/状态/分页有稳定共同职责时再提炼DataTable，不为“高级表格”改写Table。Agent任务列表如没有表格需求，不强行采用DataTable。

交付结果：Dashboard从概览进入筛选项目、批量完成、新建/编辑、看成员分工构成闭环；URL前进后退与刷新可重现视图，创建/修改立即反映在概览和成员。Sidebar/AppShell/PageHeader的两种demo用法成为正式文档案例，不能保留一个只对Agent好用的壳。

阶段A→B→C有顺序依赖；D的壳接入在A完成，业务迁移在Agent主要闭环后推进。每批只以真实已实现内容更新路线图，不把D提前变成40组件的大排期。

## 验收与交付证据

实施需要同时检查行为与结构，避免把文件数量或类型通过当成设计完成。

- 行为：每批走上述用户路径，截取正常、需要操作、失败/停止及桌面宽/窄窗口关键状态；记录主题和尺寸，不安排移动端专项。重点操作包括IME、附件读取/移除、滚离/回到底部、切任务、拒绝、重试、键盘关闭与焦点返回。静态截图不能证明动画和取消有效，必须真实操作。
- 状态：runtime/session少量有意义测试验证取消后不再写入、同任务不重入、不同任务独立、waiting不会被resume绕过、旧request失效、重试不重复产物、附件删除不回填。计时测试用可控clock，不等待整段脚本时间。Pro滚动/焦点在真实浏览器验证，不写源码字符串断言。
- 结构：审查App只组装、feature不跨内部import、消息/Inspector共享ID与对象、Pro无Router/SDK/runtime业务、没有大useAgent/遗留useDashboard与新路径并存。通过调用链与类型检查，不通过搜索某个文件名判断架构。
- 安装：首个Pro跑真实tgz和shadcn消费项目，包子路径、声明、CSS、主题、依赖闭包均可用；以后变更构建/重写规则再重跑。常规每批跑受影响包typecheck/lint/build，根build在跨边界交付时按依赖顺序运行，不反复执行无新增信息的检查。
- 文档：实际读取导出的Pro Markdown与llms输出，例子源代码完整；两demo在站内iframe和独立地址各走一次路径，外观变更不中断运行，监听与URL生命周期正确。

本轮设计仅检查文档链接、源码证据、类型合同的一致性与敏感信息。UI视觉、交互、真实安装和构建均属于实施验收，不能把未做的工作写成已通过。设计完成后可本地commit文档；是否push、发布或部署分别遵从用户授权。

## 依赖调研快照

以下是2026-11-03调研记录，用于定位实施前要核实的项目，不构成长期版本约束。

| 候选                     | 核对结果                                                                                                               | 实施前的具体检查                                                                                          |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `@pierre/trees`          | npm latest为1.0.0-beta.6；license字段Apache-2.0；React peer覆盖19，依赖Preact与Pierre theming                          | 在React19实际安装tarball，验证搜索/焦点/选择、light/dark与SSR/build边界；核对LICENSE全文                  |
| `@pierre/diffs`          | npm latest为1.6.3；license字段Apache-2.0；官方docs有React、patch与two-files入口；registry元数据含workspace/catalog引用 | 先确认分发tarball可正常消费、worker/shiki/CSS资源路径及主题接口；有问题选已验证发布版本，不自行写diff引擎 |
| TanStack Router          | 站点已有该Router，官方支持hash history，仓库MIT                                                                        | playground添加匹配现有依赖系列，检查锁文件与peer；不顺带引入Start/Query/Table                             |
| AI Elements/assistant-ui | 只参考公开组合与外部状态接入理念                                                                                       | 不安装整库、不改变Base UI/材质体系；未来若要采用runtime需另评当前合同                                     |

官方入口见[总览参考](README.md#参考与取舍依据)。版本核对要与许可证和真实消费验证一起做，不能只因官网示例能运行就认为LumenUI的npm与shadcn两条链都可用。
