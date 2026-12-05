# LumenUI 开发规则

## 项目与目录

- 品牌名称为 LumenUI，仓库和目录为 `lumen-ui`，组件包为 `@lorelum/lumen-ui`。仓库保持 private；公开仓库、发布 npm、部署和推送须有任务授权，构建不等于发布。
- 使用 Bun、严格 TypeScript、OXC。文档站使用 Vite、TanStack Router、Fumadocs，不使用 Next.js。
- `packages/ui` 维护 shadcn / Base UI 组件及工具，Pro 位于 `src/pro`；`packages/theme` 是主题、材质参数与 Tailwind 语义映射的唯一来源；`apps/site` 维护文档与材质调参页；`apps/playground` 组合真实组件展示 Agent 工作台和 Dashboard。
- 按功能组织目录，区分 model、view-models、views；一个文件负责一件事，不靠拆文件代替模块划分。演示状态留在应用，不进入组件包。
- 双 Demo 按 [tasks](docs/development/pro-demos/tasks.md) 持续跟踪，先完成共用入口，再逐个研发 Pro 并立即实装页面。demo 重在展示组件；数据用短小 fixtures，局部 hook 管交互，不预建 runtime、API client、持久会话或业务 store。没有独立职责就不创建空层。
- Agent 与 Dashboard 是独立应用；站点外部可切换示例，Agent 内部不引入 Dashboard 的导航、链接、数据或状态。从空壳逐个搭建已交付组件，不提前画手写侧栏、欢迎简报、待开发卡片或以后会删除的填充。每个组件完成安装、文档、实装与本次获准的检查后，按任务授权 commit、push 并核对远端，再继续下一组件，不逐组件等待确认。
- Agent Pro 以长任务为默认场景：正文、宿主提供的原始 Thinking 或 summary 和连续工具段按顺序组织；几十到上百次调用默认聚合为紧凑摘要，单项明细按需展开。组件设计先于实现，按实际依赖顺序交付，不用单个 Accordion、Card 或通用选择器的薄包装冒充完整交互。文件入口优先复用 Attachment，阅读工作区不等同于产物组件。重设计见[方案](docs/development/pro-demos/redesign/README.md)。
- Agent 过程数据以有序原始事件为准：一次模型请求可批量产生多条独立工具调用，每条有稳定 ID、参数、状态和结果。Conversation 默认聚合连续工具；显式隐藏 Thinking 时只在渲染层过滤，再聚合因此相邻的工具，不跨正文、压缩标记、custom 或消息边界。上下文压缩独立展示运行/完成/失败，不冒充 Thinking 或工具。Reasoning 支持 raw 原文与 summary 标题，不编造内容或耗时；标题无正文不提供空展开。ToolCall 摘要由宿主明确的活动分类/集成元数据统计，不要求人为标题、不猜工具名或命令内容，不把调用数冒充文件数。ToolCall 是执行记录，不默认提供手动重试、重跑或取消单个工具的入口；失败由 Agent 自行决定后续调用，新调用使用新 ID，原失败保留。独立操作只用于复制或查看记录，整轮停止归输入器。参数流入、待执行、运行、成功、失败与取消分开；typed renderDetails 直接接收单次 payload。
- 工具展示预设位于独立扩展包 `@lorelum/lumen-ui-tool-presets`，消费者显式安装 `@pierre/diffs`；主包与 shadcn 闭包不引入它。Read 在调用行显示文件名、提示完整路径，详情只显示内容；Edit 使用真实 diff 与解析后的增删统计；命令行已有输入时详情只展示输出。宿主显式适配 payload，不猜工具名称、不统一堆输入/输出 JSON。主包 renderTarget 只定制文件名等目标内容，名称和耗时保持普通文本；renderLabel 在完整默认 Shimmer 外组合静态统计。路径 Tooltip 与下划线只作用于目标，使用自定义标签时不附加原生 title，避免双提示；名称与目标仍共用单一 Shimmer，不复制光效或 Disclosure。
- React 为 peer dependency，产物不内置 React，不泄漏源码 alias。只为 `@lorelum/lumen-ui` 和 `@lorelum/lumen-ui-tool-presets` 生成 npm 安装包；主题工作区、文档站和演示应用不发布。
- 组件包不引入文档站、业务 Router、认证或权限框架，不请求业务接口。不为假设中的扩展预建框架，不保留已废弃 API 的兼容分支。

## 组件开发

- 文件树与差异展示优先使用成熟外部能力，文件树优先评估 Pierre 的 `@pierre/trees`，差异优先评估 `@pierre/diffs`；按场景核对功能、许可证和扩展能力，必要时适配主题，不包一层缩水 API。不独立排期自研 Tree 或 Diff；权限树、结构化数据和运行层级分别选择合适内核，不假定文件树可直接替代，也不限定只能使用某个供应方。
- Cascader 组合 Input、Popup、ScrollArea 与 Base UI ToggleGroup 的分列选择。输入区保持单一表面，尾部内嵌箭头与清除；菜单行复用 shared/menu-item 的 Dropdown 配方，分列零 gap、6px 内边距与结构分隔，公共控件时序驱动列宽和新列过渡。默认叶级提交，changeOnSelect 允许中间级；hover 只浏览。searchable 只搜索已加载完整路径；isLeaf=false/onExpand/option.loading 让应用按需供数，组件不请求业务接口。禁用不提交，只读可焦点不可开；name 提交符合策略的 JSON 路径，必填走 Field/Form。ref/render 留在真实 input，不引入第二套浮层或树引擎。
- TokenCounter 展示调用方提供的非负安全整数计数；估算必须显式标记，未知上限不显示伪预算，零上限是零预算。默认小圆环与比例，text/bar 分别提供文字与完整预算布局；数值文字无独立材质，提示复用 Tooltip，轨道和圆环复用 Progress/Progress.Circular。超限保留真实数值与比例，只限制轨道填充；可选明细只展示不累加。不按字符数伪算 token，不内置 tokenizer 或费用引擎。
- Shimmer 对短文本施加 CSS 光感，无独立材质；光效元素按内容宽度布局，不用 flex-1 拉伸到整行空白。工具名称与目标合为一条同字号文本，以间距分隔，共用单一 Shimmer 和整行省略，文档保留长命令示例；默认基色与峰值使用主题次要文字和正文，显式色通过共享解析器及文字明度规则派生。active 开关效果，paused 保留相位暂停恢复，speed 为正数倍速，direction 控制光带方向。原生 span 默认不播报，role=status 显式启用；减少动态效果和强制颜色显示普通文字。不使用计时推断进度或结果。

- 有独立移动表面或按住反馈的控件遵循 [控件运动规范](docs/development/控件运动规范.md)：时序使用主题 `--control-motion-duration/easing`，默认活动材质复用 `controlMotionMaterial`（Clear、transmission=100、blur=0），位置、形变、材质同时启动，按住保持、松手立即恢复，不加 delay。静止/选中/按住材质切换组合 `shared/motion-material.tsx`，按住标记用 `shared/use-press-motion.ts`，已有 Primitive 拖动状态直接复用。轨道与移动块独立，文字不缩放；Radio 只做局部按压，Switch/Slider 仅滑块进入活动态；不复制 Tabs 几何到其他语义控件。显式 motionMaterial 优先，motionColor 省略时跟随部件 color，实例 tint 优先。减少动态效果关闭过渡与形变，保留状态和焦点。

- 开发、扩展或修复组件及其文档时，使用仓库内 [lumen-ui-components Skill](.agents/skills/lumen-ui-components/SKILL.md)。它提供执行步骤和按需参考；具体组件约定继续以本文件与组件开发规范为准。

- 新增或调整组件前阅读 [组件开发规范](docs/development/组件开发规范.md)。先确定真实表面、行为元素、默认材质与阴影，再实现；调用共享 Hook 不等于完成主题与材质接入，必须检查颜色来源、属性合并和实际绘制。

- 基于 shadcn 的 Base UI 路线，保留标准组合、交互和类型。按需通过官方 CLI 查 `info`、`docs`、`dry-run`；更新先看 diff，不批量安装、不覆盖已有定制。
- 多部件组件统一沿用 Dropdown 的点式 API：根组件可直接渲染，使用 `Object.assign(Root, { ...parts })` 暴露子组件（如 `Card.Header`、`Dialog.Content`、`Progress.Circular`）；公开入口不再导出 CardHeader 等旧平铺值，也不保留兼容别名。仅内部实现模块可按需导出部件；Props 类型和独立 Hook/工具函数保持常规命名。包入口、组件子路径、registry、示例、Dashboard、测试与文档必须同步迁移。
- 材质填充、边缘与外部阴影分开控制：结构表面保留真实材质时通过公共 `edge: "none"` 关闭轮廓和内高光，通过 `shadow: "none"` 关闭投影，不用局部 CSS 或清空材质绕过；Sidebar/PageHeader 不叠整圈边缘或右侧装饰线。
- 优先组合现有组件。外观通过语义变量、variant、material 表达，不在文档或 playground 用 className、选择器偷偷覆盖组件颜色、字体、圆角。
- Button 的外观与颜色分开：variant 为 `solid`、`glass`、`clear`、`flat`，color 支持 `default`、`primary`、`danger` 和任意 CSS 颜色（含 CSS 变量），默认 solid + primary。不保留旧的 primary、secondary、danger variant 兼容分支。其他组件的同名 variant 不受此限制；不照搬 shadcn 的变体清单、不为数量添加样式。
- Button 的 solid 使用实色强调材质，glass 使用 balanced，clear 使用 clear；flat 使用语义色淡填充与同色文字，没有边缘反光与模糊，不使用外部阴影。color 同时作用于材质填充与文字，不能只改文字色；颜色从主题变量和材质预设解析，不在页面复制蓝色、红色值。显式 material 替换 variant 材质，仍与 color 组合；显式 tint 优先于 color，foreground 独立。
- 同种非强调表面的语义色共用 OKLCH 明度与色度上限，参数由主题管理；不按颜色单独试透明度或给 Default 添加亮暗特判。文字色与表面色分别控制，不能直接用相同品牌原色叠在一起。
- Input 使用 `glass`（默认）与 `flat` 两种表面，尺寸为 `sm`、`default`、`lg`；原生数字 size 用 `htmlSize`。保留 Base UI 的 onValueChange、render、函数形式 className/style 和原生表单属性。禁用、只读、错误使用标准属性，不另造状态 API。Input 用真实外层承载共享材质与边缘，内层透明原生输入覆盖整个表面；ref、render、事件和表单属性留在原生输入，className/style 维持外层几何与输入内边距。Button 与 Input 的 Glass/Flat 共用 controlMaterial 配方，不在各组件另调染色或复制材质参数。
- Dropdown 与 Select 使用组合 API，如 `Dropdown.Item`、`Select.Trigger`；不保留 DropdownMenu 或 Select 平铺部件的旧导出。根组件继续沿用 Base UI 的受控与非受控行为，Select 保留泛型与单选、多选值类型。Dropdown.Item 用 `color="default" | "danger"` 表达语义色。Select.Trigger 的 `glass | flat` 与 `sm | default | lg` 对齐 Input，复用 controlMaterial 和 MaterialFocus；Flat 不加外部阴影，弹层材质独立。Select.Content 默认 alignItemWithTrigger=false，按 side / align 定位并保留开关动画；覆盖触发器模式由调用者显式开启，不能因为该模式而全局禁用弹层动画。Select 弹层使用 fixed 定位，保持局部主题 portal 下的视口坐标稳定；回归必须在长页中部与下部检查打开、选择、关闭不带动页面滚动，不能只测顶部示例。材质交互读取 Primitive 的实际禁用状态，包含根组件传下来的禁用。
- Tabs 保留 Base UI 的选择、受控值、键盘与禁用行为。默认标签按内容决定宽度，sizing=equal 仅横向等宽，纵向保持正常行高；radius 默认 full，选中块保持胶囊圆角；纵向轨道圆角上限为单行高度的一半加内边距（1.5rem），不得把整列变成椭圆，支持 none/sm/md/lg/full，不使用含义模糊的 rounded 枚举，Indicator 可单独覆盖；overflow 默认 scroll，仅真实溢出时裁切并显示滚动按钮，轨道与按钮是滚动视口的外部兄弟，禁止用 scrollLeft/scrollTop translate 抵消其滚动；蒙版只在有可滚动内容的一端淡出标签与 Indicator，禁止用页面底色遮盖或重绘轨道。选择或聚焦仅滚动视口而非页面，overflow=visible 关闭滚动。溢出列表触摸优先原生滚动，其余场景保留 Indicator 拖动；选中块是独立的共享材质表面，位置和实际宽高同步过渡；不把每个标签的背景切换伪装成滑动。选中块默认复用 Input、Select 的 controlMaterial("glass") 与 sm 阴影，静止选中层完整沿用 Glass 配方的透光率，不强制 transmission=0，不为了保持纯白覆盖材质参数，默认活动态在 Clear 配方上设置 transmission=100、blur=0，只保留边缘反光，不使用填充、背景滤镜或暗色渐变，不自行用 Solid 替代；调用者可通过 Tabs.Indicator.motionMaterial 完整替换交互材质，motionColor 独立配置交互颜色，省略时跟随 color，实例 tint 优先，foreground 控制文字色。普通切换的位移、材质与尺寸同时启动，禁止人为等待材质变化后再平移；默认选中效果在轨道内展开，allowOverflow 允许宽高分别在贴合尺寸上每侧增加固定 6px，不使用等比缩放，不保留放大模式 API；variant 表达完整预设，在 tabs/presets.ts 集中定义轨道、形态、静止与交互表面和阴影；Tabs.List 只管理预设与轨道，Tabs.Indicator 是可替换的直接子级 slot，省略时渲染默认项，显式提供时不得重复渲染。Indicator 拥有 variant、material、color、motionVariant、motionMaterial、motionColor、shape、allowOverflow，List 不保留对应冗余配置。材质优先于部件样式，部件样式优先于整套预设，未覆盖部分继续继承。支持 Base UI render 与 ref、函数 className/style；children 可替换材质层，外层仍管理几何与拖动。Fragment 可包含 slot，自定义封装使用 render，不在 Indicator 外多包 DOM。Flat 预设组合 Clear 轨道、Flat 选中块和透明交互层；Line 使用 Clear 线形轨道和 Glass 选中线，横向位于标签下方、纵向位于标签左侧，不绘制卡片或胶囊形轨道；Line 交互保持固定厚度，位置与长度跟随标签变化，默认不向轨道外缩放，显式 allowOverflow 时仅沿排列轴扩展，坐标相对于内部内容层；松手即开始吸附位置、恢复尺寸与材质，不等待位移完成；按住时保持放大的交互材质（默认透明玻璃），拖动时按邻接标签尺寸连续插值，松手才提交选中值，取消回到实际选中项。横向触摸拖动保留页面纵向滚动，指针坐标更新不触发逐帧 React 渲染；减少动态效果时关闭形变与过渡。文字和图标不随选中块缩放。轨道材质绘制在固定外层，标签与 Indicator 同在内部内容层并由浏览器一起滚动，不在标签列表父容器叠加 backdrop-filter；纵向标签使用明确行高，不用 h-full 撑满整列。纵向与 line 同样使用独立移动的材质指示器；不再提供 TabsContent，内容由调用方组织。
- Empty 使用 Empty.Header/Media/Title/Description/Content 组合。根容器默认仅布局，size=sm 用于紧凑嵌入，material 显式添加表面；不复制 Card 外观。Empty.Media 的 icon 变体复用 controlMaterial("glass") 与 sm 阴影，默认中性染白、暗色遵循主题；color 与 material 使用公共染色机制，关闭装饰跟随光。default 媒体容器不重复包材质，便于放 Avatar、图片或自定义内容。Empty.Description 使用真实 p 并保持类型一致；加载、过滤、重试和新增行为属于调用方，组件不维护业务状态。
- Tooltip 沿用 Base UI 的 hover、键盘焦点、Escape、受控状态和延迟行为；公开 API 为 Tooltip、Tooltip.Trigger、Tooltip.Content、Tooltip.Provider。Content 统一封装 Portal/Positioner/Popup，默认顶部居中、fixed 定位、8px 间距，挂载到最近的主题 portal；默认使用中性染色 Panel、surface: "control" 和 md 阴影，关闭跟随光，不添加实色边框；showArrow 默认开启，可显式关闭；显示时沿用 Primitive.Arrow 定位，箭头与面板共用一条闭合轮廓和材质填充，不能在矩形底边外拼接独立三角形；连接处不得保留内部边缘。Root 为提示生成唯一 id，Content 固定 role=tooltip，Trigger 合并已有 aria-describedby 与提示 id；不自行维护第二份 open 状态。基础使用不要求 Provider；Provider 只用于共享一组提示的延迟；需要在工具栏按钮之间平移时，多个 Trigger 共用一个 Root/Content，通过 payload 提供内容，不为每个按钮重建浮层。Positioner 使用位置过渡并尊重 instant 与减少动态效果；示例明确写明 Hover／悬停，不用“查看说明”暗示点击打开。Trigger.render 组合真实控件，原生禁用按钮需由可聚焦容器承载提示；触摸行为沿用 Primitive，不另造长按计时器。参数文档逐部件列出，材质、位置、延迟、分组各用独立示例，不把 Tooltip 当作可交互菜单。
- Combobox 直接沿用 Base UI 的查询、选择、键盘、表单与展开状态。Control 是统一材质与焦点表面，使用 controlMaterial 的 Glass/Flat 与 sm/none 阴影；Input 保留原生输入属性，视觉尺寸在 Control 配置。Content 复用 floatingMaterial、fixed 定位与最近主题 portal。多选 Chips/Chip 按所选顺序渲染，Chip 内置可命名的移除入口；分组使用 Group/GroupLabel/Collection。请求、排序、异步竞态与业务状态留给调用方，不建立第二份选择或展开状态。Empty 保持挂载，加载通过 Status 表达。
- Select、Dropdown、Combobox、HoverCard、Popup、Tooltip 的 Content 使用 `shared/floating-content.tsx` 组合各自的 Base UI Portal/Positioner/Popup，共享最近主题容器、contents 包装、材质与函数样式合并。Select/Dropdown/Combobox/HoverCard 保留完整进入/退出关键帧：透明度、0.95 缩放、按方向进入、transform-origin、退出 forwards 保持与减少动态效果；Popup/Tooltip 保留原有 starting/ending 的 opacity/scale transition，Tooltip 保留 Positioner 的工具栏位置平移。定位默认值、圆角、宽度、阴影、overflow、方向位移与 instant 差异由明确的外观配置保留，不用重构改写默认效果。HoverCard/Popup/Tooltip 共用 useFloatingSide 的 RTL 方向转换与 PopupSurface 箭头闭合轮廓，公开类型继续来自各自 Primitive。Combobox 复用同一组 transform 关键帧，不能把独立 scale 属性排除在过渡之外，也不能靠删缩放掩盖瞬缩。Select 的覆盖触发器模式、Combobox 搜索与 Dropdown 子菜单语义留在各自 Primitive。定位演示的选中值与本次 placement 分开，下次打开时才应用新方向。
- Attachment 接收兼容 File 结构的 data，status/progress/error 由调用方管理；组件不请求上传、不创建 URL。variant=card/chip/thumbnail 分别为信息卡、紧凑标签与独立方形缩略图，默认 card；默认中性 Glass、control 表面与 sm 阴影，容器关闭跟随光。Thumbnail 无内边距，完整矩形图片铺满单层圆角裁切，不以圆形头像充当示例；删除按钮独立悬浮，各形态仅在 hover/focus-within 时显示；Thumbnail 按尺寸从右上角内缩 6px/8px，Card 使用紧凑间距与较小圆角，删除按钮尾部垂直居中并对齐 6px/8px 内边距，Chip 保持尾部居中；Card 没有删除按钮时，文字末尾仍保留独立的尾侧留白（Small 12px、默认 16px），不直接沿用图标侧的紧凑内边距。Card/Chip 有删除按钮时稳定预留横向空间，不能遮挡文件名或改变布局。onOpen 显式启用主体打开，普通文件不默认预览；Open 与 Remove 为兄弟按钮，不嵌套。图片加载与失败状态由 Image 负责，和上传状态分开；临时 URL 由调用方释放，ready 不暗示已上传。
- Image 保留原生 img 属性、ref、className/style，containerProps 管理外框；width/height 预留比例，aspectRatio 可覆盖，fit 默认 cover。原生 load/error 及缓存 complete/naturalWidth 驱动 Skeleton 与失败占位，src 变化重新加载。加载／失败占位是真实表面，默认中性 Panel、control 表面与 sm 阴影并关闭跟随光；material 替换占位材质，自定义 fallback/loadingFallback 共用同一表面。成功后移除占位材质，不给图片本身铺玻璃；Attachment 缩略图由 Image 承担占位表面，不重复叠加外层材质或不透明底色。图片放大统一组合 Image.Preview，由成熟图片预览库承担视口适配、缩放拖动、Escape、背景关闭、焦点返回和过渡，不把 Dialog 当图片查看器、不自建手势内核。普通 Image 保持静态，Preview 的原图地址独立于缩略图；Attachment 的 onOpen 使用同一受控预览，普通文件不默认预览。预览继承最近主题 portal，按钮复用共享材质，图片内容不叠加玻璃。
- Dropzone 由原生按钮承担点击与键盘，隐藏文件输入仅用于系统选择器；accept/multiple/maxSize/maxFiles 在选择与拖入时共用校验。onFilesSelect 返回本批通过的 File[]，onReject 返回逐文件 code/message，并显示内联错误；文件列表由调用方持有并组合 Attachment。不接上传服务、不伪装成原生表单文件字段，不推测上传状态；默认中性 Glass、control 表面与 sm 阴影，容器关闭跟随光，Title/Description 为文字 span。
- Chart 继续组合 Recharts，不另建数据配置引擎；根组件默认仅布局，无背景、模糊、边缘反光或阴影，不提供 variant。显式 material 通过共享 useMaterial 添加表面，关闭跟随光；嵌入 Card 时不重复添加材质。系列颜色由 config 和最近 LumenProvider 的 mode 派生到容器 CSS 变量，未指定颜色时按 --chart-1 到 --chart-5 分配；不注入全局 .dark 样式，不暴露仅用于内部注入的 Chart.Style。Chart.Tooltip/Legend 默认带对应 Content，仍保留 Recharts 属性和自定义 content。数据提示沿用 Recharts 的鼠标与键盘数据联动，仅外观复用 Tooltip/Popup 的 floatingMaterial，不硬套普通 Tooltip.Trigger；formatter 沿用 Recharts 的格式值或 [值,名称] 返回约定，数字 0 不视为空。图例交互用真实可聚焦按钮，隐藏系列状态留在使用方，隐藏后保留图例以便恢复；标记、网格、文字和阴影来自共享主题。坐标样式对准实际 Recharts 刻度节点，保留调用者显式颜色。文档示例源码自包含，六材质对照归入示例区的指定材质小节，使用相同数据与容器响应式布局。
- Popup 使用 Base UI Popover 承担点击展开、外部点击关闭、Escape 与焦点返回，默认非模态，不自行复制 open 状态或键盘逻辑。公开 API 为 Popup、Popup.Trigger/Content/Title/Description/Close；Title 或 aria-label 为交互浮层提供名称。Content 默认底部居中、fixed 定位、中性 Panel、control 表面与 md 阴影，关闭容器跟随光；Portal 使用 contents 并挂载最近主题容器。showArrow 默认 false，开启后与 Tooltip 复用 shared/popup-surface 的完整轮廓，不拼接独立三角形。Close 由调用者按需组合按钮，不默认加关闭图标；表单、保存和受控业务状态留在示例或使用方。
- Separator 是结构分隔，不铺独立玻璃、不启用跟随光、不叠加阴影；线条通过共享 --separator 生成，材质内部取其前景色、普通页面取正文色，--separator-opacity 统一控制强度，--separator-color 可显式覆盖。Table 行列分隔、Select 与 Dropdown 分组线共用该变量，不直接使用实心 border-border 或各自试透明度。line 为连续细线，fade 为两端渐隐；水平与垂直行为对齐。
- Pagination 是独立分页组件，根 nav 使用共享中性 Clear 材质与 sm 阴影、surface: "control"，关闭容器跟随光；选中背景只有一个持续挂载的共享 Glass 表面和 sm 阴影，关闭装饰层跟随光；跨页码范围切换也让唯一选中表面从当前绘制位置连续移动，沿用 Tabs 的位移曲线，不在各按钮间切换材质；首次定位、容器尺寸变化与减少动态效果时直接对齐。翻页后暂停原位置的 hover 背景，直到鼠标真实移动，避免重排后另一个页码被自动点亮。按住页码时沿用 Tabs 的同步位移、展开和透明 Clear 材质过渡（transmission=100、blur=0），持续按住保持，拖动时位置直接跟手且不更新页码，松手只提交最近的可用页码一次，取消回到原页；松手或取消立即恢复 Glass，不加等待；文字不缩放。普通页与方向按钮是轨道内操作，不重复叠加材质。color 只控制当前页染色，material 替换根轨道；亮暗由主题控制。支持受控／非受控页码、首尾和相邻页码、省略号、前后禁用、尺寸与键盘聚焦；不自行请求数据或跳转。Table 直接组合 Pagination，不复制分页状态或保留 TablePagination 兼容包装。
- Table 保留原生 table/thead/tbody/tr/th/td 语义，默认白色染色的 Panel 与 sm 阴影由真实滚动容器承载，使用 surface: "control" 去掉使白色发灰的暗色渐变，关闭跟随光；表头、行和单元格不重复铺材质。variant=plain 去掉默认表面，显式 material 优先。className/style/ref 留在 table，containerProps 管理滚动容器；固定表头相对于容器，不额外铺设背景。color 复用 useMaterial 的公共低色度染色（colorTone: "subtle"），亮暗按 --surface-tint-lightness / --surface-tint-chroma 派生接近白色／黑色的色阶，不把品牌或语义原色直接铺满表面，默认保持中性染白，显式 material.tint 优先；固定表头与列跟随同一 tint，plain 无独立表面时不因 color 新增背景。Table.Head/Table.Cell 的 sticky=start/end 固定列，stickyOffset 支持连续多列；表头与固定列交叉单元格层级最高，保留原生表格结构，不克隆表格或同步滚动。列宽布局可通过 columns 配置，Table.Head/Table.Cell 的 column 关联列 id；原生 colgroup 决定宽度，固定偏移从同一份宽度派生，拖动与键盘调整共用上下限，支持受控 columnWidths。行状态绘制在单元格上，使固定列保留斑马纹、悬停与选中反馈；刷新保留原行且不改变高度，首次加载使用 Table.Loading，空／错误使用 Table.State。排序按钮由 Table.Head 的 sortDirection/onSortChange 组合；useTableSelection 只管理键集合，禁选和跨页全选遵循当前 keys 范围；Table.Toolbar 与独立 Pagination 组合在滚动区外，不提供 Table 专属分页实现。禁止引入 TanStack Table 或另造数据引擎。排序、过滤、分页和选择由使用方管理，不在 Table 复制业务状态；示例必须实际可操作，选中行与斑马纹使用共享语义底色。
- Form 直接沿用 Base UI 的提交、校验时机和服务端 errors；Field 使用 Base UI Field.Root 管理字段状态，Field.Label、Field.Description、Field.Error 自动关联控件，不重复维护 checked/value/invalid。默认提交时校验，错误以内联消息显示；原生必填等规则留在控件，跨字段同步校验使用 Field.validate，异步服务端结果通过 Form.errors 接入。Field.Control 只用于需要接入字段能力的原生或自定义控件，Input/Checkbox/Select 不额外包一层。Label 保留原生 htmlFor 语义；表单布局和文字不默认绘制材质。横向复选框与输入字段的正文用 Field.Content 组织，不为了全宽布局拉伸 Checkbox。
- Checkbox 由 Base UI 管理 checked、indeterminate、disabled、readOnly 和表单输入，材质从 render 回调的真实 state 派生，不维护第二份勾选状态。默认 Solid 选中态用强调材质，未选中用中性 Glass；Glass 和 Flat 共用 controlMaterial，Flat 无外部阴影。color 与 variant 分开，material 显式覆盖表面；固定 20px，不提供 size。半选用横线，选中用勾号；默认符号从起点沿路径绘制，取消时沿原路径反向擦除；快速切换从当前进度接续，不放大或淡入。Solid 强调色勾号共用 --control-checked-foreground，Glass/Flat 保留对应前景色；符号颜色不跟随勾选切换变黑再变白。invalid 使用共享 Glass 的 danger 淡染色与错误边缘，Flat 保持 Flat，不切换成整块实红，未选中也能辨认。表单示例以内联 Field.Error 展示校验失败，不弹浏览器原生校验气泡，修改值后清除旧提交结果。真实 span 同时承载材质、焦点与行为，保留 ref/render、函数 className/style 和原生表单属性；不新增包裹层或用伪元素扩展点击区覆盖材质边缘。Checkbox.Group 直接沿用 Base UI 的 allValues/parent 与值数组，组禁用也要关闭表面跟随光。
- Markdown 使用 Streamdown 处理增量 Markdown，正文只负责排版，表格与代码组合 Table、CodeBlock。默认忽略原始 HTML，不开启 raw HTML 解析；累计文本由调用方提供，不绑定模型请求或滚动。自定义元素与链接操作由调用方接入。
- CodeBlock 只展示和复制代码，不执行代码；Shiki Web 按需加载语言，未知语言显示纯文本。根表面沿用中性 Panel、control 表面与 sm 阴影，语法颜色从共享语义色和文字明度参数派生；增量代码与展开状态独立。showHeader 默认 true；false 时隐藏标题与分割线，右上角复制仅 hover/focus-within 可见，无 hover 设备保留入口，并为代码留出复制位置。Markdown 默认 showHeader=false，codeBlockProps 可覆盖，copyable=false 关闭唯一复制入口。长代码折叠时裁切并在底部渐隐处显示居中展开按钮，展开后随页面阅读；未设置 maxLines 时，短内容和展开后的代码不建立纵向滚动容器，仅真实横向溢出时开启横向滚动。有效 maxLines 为正整数，优先于 maxHeight，启用按行限高的原生纵向滚动并关闭折叠按钮，短内容仍自然撑高；Markdown.codeBlockProps 保留同样能力。
- Status 组合 Badge 与 Spinner，只展示调用方提供的 waiting、running、completed、failed、cancelled 状态，不用计时或动画推断成功；点式 Indicator/Label 保持图标和可访问文字一致，默认中性标签表面。
- Card 只在根容器绘制材质，default 为 Panel、soft 为 Balanced，分别使用 md、sm 公共阴影；plain 无材质无阴影。Footer 默认不铺第二层底色或边框，Description 继承材质文字色并降低不透明度；根容器不统一裁剪内部控件的焦点或弹层。Card 是内容容器，不把整张卡片自动变成按钮，操作由内部真实控件承担。
- Badge 的 variant 与 color 分开：solid、glass、flat、clear 共用 controlMaterial；默认 glass + default，颜色支持 default、primary、success、warning、danger 和 CSS 颜色。尺寸为 sm、default、lg，dot 在文字前显示状态点；Badge.Remove 是带可访问名称的内部按钮，由调用者维护删除状态。静态标签关闭跟随光和外部阴影，不复制Button的按压效果；有移除按钮时根元素保持非交互容器。旧颜色型 variant 不保留兼容。
- Avatar 默认用共享 Glass 配方与 sm 阴影，关闭跟随光；图片只覆盖本体，不裁剪角标。Fallback 保持透明并继承前景色，图片和回退继承同一圆角。size、shape 由 Avatar.Group 提供继承值，单个头像可覆盖；GroupCount 复用 Avatar，不另写配色和尺寸。头像组不额外添加 border、ring 或 outline 分隔，保持单个头像的材质外观；键盘焦点仍由共享 focus-visible 规则绘制。加载状态和失败回退沿用 Base UI，演示图片使用本地资源。Avatar.Artwork 用多层 SVG 曲面绘制可染色的磨砂玻璃头像，沿用 Avatar.color；动画只移动内部层，提供 paused 并尊重减少动态效果设置。
- 有独立表面的控件自带合适的材质；结构、文字与内容部件不层层重复铺玻璃。材质作用于组件真实表面，不通过示例外包一个玻璃容器伪装支持。
- 材质外部阴影通过 `useMaterial(material, { shadow })` 选择大小：sm、md、lg 分别读取 `--shadow-sm`、`--shadow-md`、`--shadow-lg`，none 关闭外部阴影；省略时使用材质自身 shadow 参数。组件按所需层级选择默认大小，不按组件 data-slot 在主题里维护名单，不用 shadow-lg 等独立阴影覆盖材质。边缘反光与外部阴影分开，嵌套材质不得继承父层的阴影大小。
- 自定义 React 组件与库内组件使用同一个 `useMaterial`。合并材质返回的 className、style 和组件自己的值，支持原有 ref、事件、无障碍属性，不丢失 Base UI 状态与函数形式的 props。
- Progress 的数值、范围、百分比与完成状态沿用 Base UI；外观 Context 只传 size/color。Root 无 children 时补 Track，Track 无 children 时补 Indicator，显式 children（含 null）不追加默认内容；不保留 Root.material，材质由 Track/Indicator 各自拥有。轨道默认中性 Clear，进度段默认品牌色实色强调材质；均关闭跟随光和外部阴影。0% 不画假进度，未知值用 null 与 CSS 短段动画，不用计时器模拟进度；减少动态效果时静止显示。普通布局用 Tailwind，未知动效进入共享主题和 registry。Progress.Circular 复用 Base UI Indicator 的公开 render 百分比，SVG mask 定义圆弧轮廓、共享 useMaterial 绘制表面，不另建配色或进度状态；中心内容可替换或使用 Value 回调，trackColor 独立染色轨道，不确定值不显示假百分比。横向与圆形的公共能力在同一个示例中配对展示并共用状态，不按形状重复章节；仅圆环粗细和中心内容等专属能力单列。
- Dialog 默认使用中性 Panel、公共 lg 阴影且关闭跟随光；Header、Body、Footer 不重复绘制表面，Footer 默认无底色和分割线。Content 的 size 控制最大宽度，scrollBehavior 区分正文内部滚动与整窗外部滚动；Body 是可选的滚动布局部件。Dialog Portal 使用 contents，不作为主题宿主的 flex/grid 布局项；嵌套模态层通过 Base UI Backdrop.forceRender 各自绘制遮罩。Viewport 与焦点管理、关闭事件、嵌套状态沿用 Base UI，保留 render、ref 和函数 className/style，不自建弹窗状态机。表单示例区分草稿与保存值，取消不能保存修改。
- Dialog、Select、Dropdown、Combobox、Popup、Tooltip 默认使用最近 LumenProvider 的 portal 容器；显式 portalContainer 优先。弹层继承所在主题，不要求调用者为每个组件重复添加 Provider。Portal 自身渲染的包装 div 必须默认 display: contents，不能只让 Provider 的 theme-portals 宿主透明；否则它即使零高度也会成为 flex/grid 布局项，触发 gap 并移动居中的触发器。定位层继续负责 fixed/absolute，不靠改 modal、blur、scrollTo 或反向 transform 抵消布局错误。Dropdown.Content 与 Dropdown.Portal 共用 FloatingPortal，避免公开部件与内部路径分叉。检查带 gap 的居中容器：打开、选择关闭及 Escape 前后，触发器相对容器的位置和容器尺寸不变；同时记录页面与祖先 scrollTop，区分布局位移和自动滚动。
- 图标通过 `data-icon` 表达位置，尺寸由组件控制。图标按钮有 aria-label，Dialog 有标题，输入有标签。演示操作必须实际改变状态，不添加无效按钮或假分页。组件示例不得导航离开预览或跳到页内其他位置；使用可操作、可观察的本地状态展示行为。

## 主题与材质

表单外壳布局遵循 [表单控件布局](docs/development/表单控件布局.md)，Input、Select.Trigger、Combobox.Control、NumberInput.Group 共用 `shared/form-control.ts` 的尺寸、文字、圆角、状态与操作几何；DatePicker、Cascader 组合 Input。相同 size 保持同一高度和排版，多选内容可撑高，步进布局保留紧凑侧边。各 Primitive 保留自身 DOM、role、ref/render 和键盘语义，不新增第二套公共 InputGroup；不能在文档示例覆盖默认样式或靠 transform 微调图标居中。

### 输入与数据展示组件的默认染色

- 有默认表面的输入和数据展示组件必须遵守染白规范：亮色模式以共享白色表面为默认值，不直接采用材质预设的灰色或品牌染色。Input、Select.Trigger、Table 等都按这条执行，不需要用户逐个提醒。
- 染色与材质分开：控件使用 `--surface-control`，数据面板使用 `--card`，弹层使用 `--popover`；这些语义变量在亮色模式统一来自白色 `--surface`。暗色模式使用它们对应的中性表面色，不硬编码白色，不按组件单独猜灰度。
- 白色变量不等于白色观感。组件库内的普通控件、标签、头像回退、面板和浮层统一使用 `shared/use-surface-material.ts` 的 `useSurfaceMaterial`，由它固定 `surface: "control"`，去掉共享材质中会让白色发灰的暗色渐变；不能只写 `tint` 就认为已遵守规范。保留玻璃透射、边缘和公共阴影，不用不透明白底掩盖问题，也不复制 Input 的 CSS 到新组件。
- 组合组件先沿用普通控件的中性 Glass 默认；附属 Button 显式指定 `color="default"`，避免继承 Primary。Solid 表达强调或实色操作，Flat 用于次要操作或轻量导航，Clear 仅用于有明确透出背景需求的用途，不为“风格化”随手覆盖默认值。Button 的公开默认仍为 Solid + Primary；轨道、按住透明层和无表面的结构部件按原有职责保留。
- 默认染白只决定默认外观。显式 `material`、实例 `tint`、明确的语义色仍按原有优先级生效；Primary、Danger 等强调状态不强制改白。Label、Field 等没有独立表面的文字和布局部件不为了染白而增加背景。
- 材质自查从实际页面区域和 DOM 开始，不能只搜索已经调用材质 Hook 的组件。Sidebar、独立 PageHeader 等承载独立区域的 Pro 默认有中性 Panel；根表面复用共享配方，内部导航行、标题和操作布局不逐层铺玻璃。AppShell 只负责布局；PageHeader 放入已有面板时使用 plain，避免重复表面。演示背景放在需要透出它的所有表面共同底层，不能只局限 Main 后再声称侧栏或页头也能透色。
- 新组件交付前，实际对照 Input 等已有组件检查默认表面的亮暗表现；白、黑、彩色预览背景只是测试底图，不允许针对底图分支改变样式。

### 公共滚动条

- 公共滚动条由 theme foundation 与 LumenProvider 的被动 scroll 监听共同提供。静止隐藏，实际滚动显示细滑块，停止 1 秒后按主题 hide-delay/fade-duration 淡出；不拦截 wheel、不修改 scrollTop/scrollLeft，不通过 React 逐帧渲染。
- Chromium/WebKit 的轨道 width/height 共用固定 --scrollbar-size；细/粗滑块通过透明边框在轨道内部绘制，滑块最小长度固定 24px、无轨道按钮；Provider 按实际滑块范围观察指针，以 rAF 插值淡入和粗细，移开同样平滑，不能用内容区 hover 加粗。--scrollbar-thin-size、--scrollbar-hover-size、--scrollbar-hover-duration、颜色和时间由主题配置。其他浏览器沿用标准 width/color 与系统 hover 外观。
- 最近的 Provider 只处理自己的滚动目标，局部主题与内部 portal 继承相应变量。纯 CSS 用法保持可见滑块；forced-colors 保留系统常显滚动条，减少动态效果时直接隐藏。一般局部内容优先组合 ScrollArea；已有 Primitive 拥有列表焦点、手势、定位或几何时保留其滚动节点，不强行增加包装。选用与适配边界见 [滚动区域复用](docs/development/滚动区域复用.md)。

### 通用规则

- 只维护一个具名主题 Linen（`linen`），支持亮暗模式。预设、颜色方案、圆角是不同配置，组件不判断主题名。
- 品牌来源为 `--brand`，默认 `#007AFF`；`presets/palette.css` 派生品牌色阶并维护独立的零色度中性灰阶，`presets/linen.css` 统一映射亮暗语义色及材质染色，`foundation.css` 映射 Tailwind。背景、正文、边框和普通材质默认中性；菜单高亮使用 --accent 的低强度前景色叠加，保留面板透色，文字继承表面前景色，不用独立实色盖住玻璃；Primary、链接和焦点提示使用品牌色，danger、成功、警告保留独立语义色。不要另写 JS 配色表或在材质预设中复制 hex。Solid Default 保留白底深色文字，按钮阴影亮黑暗白且几何参数一致。
- 主题以 `.lumen-ui` 为作用域，dark 类控制暗色。React 原生接入使用 `LumenProvider`、`defineTheme` 和 `useMaterial`；应用外层配置一次，普通组件用法不重复包 Provider。
- 主题变量的 `default` 同时作用于亮暗模式，`light`、`dark` 仅覆盖对应模式。材质定义中两种模式共用的字段直接写在定义上，再由 light / dark 覆盖；组件显式传入的参数最后覆盖。
- 六个内置材质为 `clear`、`balanced`、`tinted`、`danger`、`panel`、`smoked`，以共享预设列表为准。具名自定义材质通过 extends 和 MaterialRegistry 扩展，不复制渲染实现。
- clear、balanced、panel、smoked 默认使用中性色阶，tinted 使用品牌色，danger 使用危险色。材质与颜色分开选择：Button 的 color="default" 使用中性来源，Primary、Danger 与自定义颜色按原有共享配方染色。普通表面以 --surface / --surface-foreground 为共同来源，Card 与弹层默认继承它；控件派生色由 theme 的 controlMaterial 统一生成，组件不另调 tint。Input、Select 与静止 Tabs 选中块使用 useMaterial 的 surface: "control"，共用无暗色渐变和清晰轮廓的控件表面；这属于材质表面，不依赖焦点是否存在。普通独立表面通过 UI 私有 `useSurfaceMaterial` 接入，底层 `useMaterial` 保留轨道、运动层和自定义裸材质用途。普通组件的默认填充独立于材质预设：Input Glass、Select.Trigger 使用 --surface-control，Card 使用 --card，Dialog、Dropdown、Select 弹层使用 --popover。亮色以白色填充；暗色控件跟随玻璃明度，填充更厚的面板与弹层使用深灰。Button Default 与 Input Flat 沿用 controlMaterial 的明度规则。显式 material 采用所选预设，与 color 组合，实例 tint 优先；默认控件填充不能再次覆盖它。
- Tabs.List 默认使用 Clear 玻璃轨道和 sm 阴影；选中块是独立表面，完整使用 controlMaterial("glass") 与 surface: "control"，和 Select 一样自然透出底色，不强制不透明填充。不得为了修改选中块而把默认轨道改成 Flat。亮暗共用填充和动画规则，只更换主题颜色。
- clear 是低填充、低模糊的通透玻璃，仍有轮廓与反光；balanced 有更明确的填充与雾面感。不能只靠模糊区分两者，纯色背景上也要能看出层级。
- tinted 与 danger 共用不透明强调材质结构，只改变语义色。预设参数由 theme 统一管理，文档、组件和调参页不能各自维护一套默认值。
- 边缘采用沿轮廓变化的渐变反光和向内消退的柔光，不做等宽纯色描边。上缘为主光，下缘更弱；默认高光克制，避免过亮光圈。edgeSoftness 调整反光柔化，blur 只控制背景模糊；检查缩放时的接缝与 1px 问题。
- 材质共用 hover 光，不增加点击局部强化；Button 额外提供按住时的整面高亮，松开后恢复，不保持点击状态。触屏在接触、移动时显示同一柔光，手指移动时持续跟随，松手或实际触摸取消时清理；不在触摸触发的 pointercancel / pointerleave 中关光，不阻止页面滚动。所有材质共用宽范围、低峰值、没有明显亮核的圆形柔光；半径使用固定 px，不随组件宽高拉伸，中心对齐实际指针位置。跟随光按组件用途选择：Button、Input、Select 触发器保留；Card、Dialog、Dropdown 与 Select 弹层、Tabs.List 容器通过 interactive: false 关闭。Dropdown 的 Button 触发器仍保留光效，菜单项保留自身悬停和选中反馈。静态边缘反光、阴影与焦点不随之关闭，更换 material 也不改变组件的交互选择。自定义组件复用同一个选项，禁用控件不响应。组件组合事件，保留原有行为；两个都开启跟随光的嵌套表面各自响应同一指针位置，不能按最近材质排除父层。光效绘制在背景层，不依赖输入控件无法稳定显示的伪元素。指针位置用 ref 与 CSS 变量更新，不随 pointermove 触发 React 渲染；减少动态效果时关闭跟随与形变。
- 焦点反馈按 [控件焦点机制](docs/development/控件焦点机制.md) 接 `shared/use-control-focus.ts`，用 React Aria useFocusRing 共享交互方式跟踪，不在各组件复制 onFocus 采样 :focus-visible、onKeyDown/onPointerDown 标记或 document 监听。input 策略显示真实编辑焦点，select 策略显示 open 或可见键盘焦点，button 策略只显示可见键盘焦点；只读且有 aria-haspopup 的 Input 是选择入口，普通只读文本仍用输入策略。Primitive 保留实际焦点、portal、恢复与列表键盘语义；不以 blur、计时器或选中值控制焦点。鼠标关闭 Select 后不保留键盘光圈，键盘关闭后仍可见；Combobox 关闭后输入仍聚焦时保留编辑反馈。MaterialFocus 只增强已有材质轮廓，不叠基础 ring；Button 基础 ring 使用同一 data-focus-visible。Flat 不加玻璃内反光与外柔光；强制颜色与减少动态效果保留可辨焦点。正常与错误焦点共用轮廓，错误只换 --focus-color；--focus-surface-light、--focus-shadow、--focus-duration 分别控制表面、柔光与过渡。disabled 关闭反馈，readOnly 仍可聚焦；不要依赖缺少 Field.Root 时不可靠的 state.focused，不把焦点等同业务选中。
- mode 是显式配置，不采样背景像素。文档预览在共享 PreviewSurface 中将白底映射为 light、黑底映射为 dark，彩色与未指定背景跟随全站设置；只改变该预览的 Provider，不修改全站模式。组件不读取预览背景或据此更换材质参数。
- 复杂材质由 theme 的共享 CSS 实现，不能用低收益的参数、额外滤镜或重复阴影堆积效果。动态背景沿用 WebGPU 与静态 SVG 回退，保留暂停、速度、幅度控制和减少动态效果设置。

- 染色共用 resolveMaterialColor / resolveMaterial 与 useMaterial 的 color 选项；实例 tint 优先于非 default 的 color，其次为预设与主题。color=default 保留材质配色。边缘使用 edgeTint（默认跟随 tint）与 edgeTintStrength 独立染色，透明度100时不增加表面填充或模糊；中性材质默认不染边缘。组件不各自解析语义色或复制混色公式。Tabs 的 List.color 为各层提供默认颜色，trackColor 只覆盖轨道，Indicator.color 和 motionColor 分别覆盖静止与交互态；材质显式 tint 只覆盖对应表面。

## 样式实现

- 动作光标由 `LumenProvider pointer` 统一配置，默认开启并继承最近 Provider。组件只在真实可点击区域接内部 `data-lumen-action`，可替换标签的静态部件按最终语义启用；Label 使用关联控件规则。禁用/只读复用 Primitive/DOM，公共规则归 theme 的 interaction.css，不复制 cursor-pointer 或逐组件 Effect。文字编辑、拖拽、resize、zoom 保留专用光标；className/style 仍可覆盖。边界见 [交互光标统一](docs/development/交互光标统一.md)。

- 普通布局、间距、排版、颜色、状态和响应式优先使用 Tailwind CSS，不另写语义 class 对应一段简单 CSS，也不把简单 CSS 搬进 Module 规避此规则。
- 只有 Tailwind 难以清楚实现的复杂视觉、动画或必要的第三方覆盖才写 CSS；页面和 feature 的局部 CSS 优先使用 `.module.css`，由所属组件导入。
- 全局 CSS 仅保留导入、基础规则、主题变量映射及必要的全局集成。公共主题、可独立导入的材质 CSS 需要稳定作用域，保留共享全局入口；不能改成只有文档站可用的 Module。
- 运行时参数通过 style / CSS 自定义属性传入，不生成不可静态扫描的 Tailwind class。条件类用 cn，重复样式优先通过组件组合复用，不新建一套 class 系统。
- 每个 Tailwind 样式入口显式指定源码扫描基准；跨 workspace 引入页面时，用 @source 包含其源码。验证运行中的开发服务和独立构建入口，不能用“构建成功”替代布局检查。
- Fumadocs 的 buttonVariants 基于 cva，追加样式要在外层用 cn 合并，避免同时保留 flex / inline-flex 等冲突类。
- Lumen 调参页使用同一套真实组件与材质；允许通过参数调整圆角等值，不在调参页重写一套 Button 视觉。

## 文档与示例

- 文档一律中文，直接说明用法、行为与参数。不要写品牌口号、空泛解释、实现过程或临时进度，不在组件前加无用的默认样式说明。
- 主题与外观单独分区，只维护“主题使用与定制”和“材质”两篇。侧栏分组清晰，文档有合适图标，不增加内部编写指南或重复页面。
- 文档侧栏的组件目录按公开组件英文名称 A–Z 排序，不按实现时间追加；Pro 组件单独分区并在分区内同样排序。组件路线图放在 apps/site/content/docs/roadmap.mdx，基础组件与 Pro 分开列 P0/P1/P2，明确首版范围及 Pro 的原子依赖、同层依赖；规划条目不生成空组件文档，交付真实组件后再加入对应目录。组件交付时同步路线图的已实现清单、待开发数量、依赖标记与批次，不让已完成组件继续占据待开发项。路线图以 AI 产品交互为主线，覆盖流式消息、提示输入、来源引用、工具调用与确认、Agent 任务和产物；不能只规划通用管理面板组件。
- 组件文档严格以 Button 为模板，二级标题固定为 `安装`、`用法`、`示例`、`参数`，按此顺序且各出现一次；不使用“基本用法”“预览”“实用示例”等别名。尺寸、颜色、状态、材质、布局、键盘等内容归入“示例”下的三级标题，复杂组合必要时再使用四级标题，不提升为独立二级章节。参数区为根组件及每个公开子组件分别设置点式名称的三级标题和专属参数表，不在同一个标题下合并多个部件。示例章节只围绕一个明确用途；没有明显关联的能力必须分开，不为了省章节合称“xxx 与 xxx”。材质用法属于各页 MDX 正文，由文档作者按组件实际适配与表面用途选择示例和位置；不统一追加尾部材质区，不要求每页展示全部预设，也不通过遍历全局预设列表自动扩充示例。完整预设说明放在主题的材质文档，不把同一组件层层套材质。
- “用法”只展示一个最小可用的真实预览，展开后提供完整源码；禁止在预览前后另放 import 清单或重复代码块。安装命令与导入路径说明全部放在“安装”。不堆叠默认材质说明、内部结构解释或复述示例行为；必要的属性和组合限制放到对应示例或参数处。示例能直接看懂时不加说明，只解释代码本身不明显的行为。
- 精简示例中的无关业务与重复反馈，不减少能力覆盖。主要外观、状态、交互与内容组合都要有能运行的预览和完整源码，不能只在参数表列属性。基础例使用最小可用组合；多选、受控、禁用、错误、定位等能力用针对性示例说明，状态只在需要展示的例子里引入。较多示例按组件目录组织，新增能力时同步对应示例和参数表。
- 所有组件文档的“安装”区统一按顺序放置：`ComponentInstallation`、固定提示“首次使用请先完成 [安装配置](/docs/installation)。”、该组件的 shadcn 本地导入路径。这里的“首次”指项目首次接入 LumenUI，不是首次添加每个组件；不按组件是否有材质、是否直接使用 Provider 决定是否显示。公共前置配置集中在安装页，已完成的项目无需重复；Provider 只在应用入口配置一次，示例里不重复包裹。
- 安装命令复用 ComponentInstallation，传组件名称即可。只提供命令安装，不恢复 Manual；默认 bun，提供 pnpm、npm、yarn，支持 shadcn CLI 和包安装。公开命令使用配置的正式 registry 地址，不从浏览器 localhost / origin 拼出发布命令。
- 示例可见文字根据正在展示的属性决定，英文首字母大写：variant 用 Primary、Secondary，尺寸用 Small、Large，材质用 Clear、Balanced 等，禁用用 Disabled。图标或业务交互示例用对应操作文案，不把所有文字都写成 variant。
- 交互预览、源码展示、每页 Markdown 与 llms 全文共用真实 TSX 源码。AI 读取 Markdown 时必须能看到代码、安装命令与参数，不能只剩 ComponentPreview 等组件标签，也不手工维护第二份示例。
- 预览中的示例整体居中，内容文字正常左对齐；Reasoning、ToolCall、Message、Plan 等阅读示例限制为 max-w-xl，Conversation 可用 max-w-2xl，不将内容块贴到预览左侧。预览层统一 `min-w-0/max-w-full`，不排除带 data-slot 的组件；阅读示例根使用 `w-full min-w-0` 与合理最大宽度，避免内容变化引起宽度跳变。长代码在自身滚动区处理，不裁剪整个预览隐藏溢出；不通过深层选择器修改组件内部布局。内容组合与整套样式预设分别展示。
- 共享 Disclosure 触发器自身约束 `w-full min-w-0 max-w-full`，不能只依赖 flex-1：Reasoning 等直接放在普通块容器内时，按钮仍需有确定宽度才能让内部单行文本省略。图标与箭头不收缩，文本区域可收缩；行内图标、文字、状态与独立操作使用 items-center，不混用基线、顶部对齐或 margin 补偿。工具 running 通过名称、目标文本与组摘要的共享 Shimmer 表达，不重复绘制 Spinner 和执行中文字；waiting/input-streaming 不冒充运行，结束停止光效，工具成功后不额外绘制对勾。折叠面板仅在关闭与过渡期间裁剪，完全展开后允许材质外轮廓与阴影显示；不要用预览外框裁切代替组件修复。
- 预览在上，展开代码在下，代码使用 Fumadocs / Shiki 高亮。控制间距，不在代码末尾额外留空行；源码空行服从 formatter，不手工添加装饰性空白。
- 预览右上角保留白、黑、彩色背景切换；彩色背景复用 Lumen 的 tahoe-flow.svg。单个预览设置不改变全站主题，不在示例内部重复添加亮暗开关或带背景的外壳。预览外框不裁剪弹层，避免成为错误的定位避让边界；背景用圆角处理，源码区单独裁剪。
- 复制 Markdown、查看 Markdown、代码复制等使用 Fumadocs 官方组件和惯例，不自造重复控件。
- 首页以同源 iframe 切换 Agent 与 Dashboard，下面提供共用外观调整，不复制 demo 实现。iframe 消息核对 origin、source 和完整设置类型，preset/mode/color/radius/pointer 更新不刷新页面或丢失演示状态；只有切换 demo 才重新载入 iframe。
- Dashboard 使用固定视口壳、可折叠侧栏和固定 navbar，只有 main 滚动，保留移动端可用布局。

## 验证与交付

- 验证与改动匹配，优先类型检查、lint、构建和真实使用路径。不要为样式写大量单测、只断言源码文字的测试，或反复做没有新增信息的验证。
- 没有用户对本次任务的明确要求，不得安排 Agent 进行截图、视觉或点击操作验收，包括委派子 Agent；旧的逐组件截图流程或历史验收授权不能自动开启这些操作。类型检查、lint、构建和必要的静态检查照常进行，不把它们说成视觉通过。获明确要求后，按限定范围复用已打开页面；定位和动画的结论必须来自相应实际操作，静态截图不能证明动画。未做或未完成的浏览器验收如实说明。
- 源码 typecheck 不依赖已有 dist；声明构建按依赖顺序读取已构建包。修改 workspace 的导出或类型解析时，从没有本地产物的检出验证 CI 顺序。
- 打包配置改变时安装真实 tgz 检查。提交前检查暂存列表与完整 diff，扫描秘密与私有运行数据，排除 node_modules、产物、缓存、日志、截图、环境文件和机器配置。
- 不丢弃工作区中已有修改，不把历史改动冒充本次新增。用户要求提交此前迭代时一并审查后纳入；commit 与 push 分开报告，核对远端分支后才声称推送成功。

- Drawer 基于 Base UI Drawer，根 side 同时定义四向位置、动画与关闭手势；Content 自动组合 contents Portal、遮罩和视口，沿用最近主题，默认中性 Panel、control 表面与 lg 阴影。Body 使用 Primitive.Content 支持正文选择，inside 固定标题与操作区、outside 由 Popup 整面板滚动，Body 在 outside 下不收缩；Viewport 只裁切滑入/拖动溢出，不能成为滚动容器，以免动画产生临时滚动条占位与贴边位移；受控状态、焦点返回和嵌套沿用 Primitive。结构部件不重复铺材质，不另造 Sheet 或手势内核。
- Citation 复用 Popup 管理预览与焦点；Trigger 的 index 由调用方提供，Link 保留原生 anchor 定位，只有 Content 使用中性 Panel。来源数据、列表和请求留给调用方。Breadcrumb 使用原生 nav/ol/li 和可组合 Link，当前页语义独立，长路径省略通过 Dropdown 组合；不绑定 Router，不给结构层加玻璃。

- Radio.Group 沿用 Base UI 的泛型选择、表单、禁用与只读行为；Radio 的 solid/glass/flat、color/material 与 Checkbox 共享配方，默认选中 Solid + Primary、未选中中性 Glass。材质挂在行为元素上，Field.Label 命名整组，Label 关联单项。
- Switch 沿用 Base UI 的 checked、事件和 Field 表单行为；轨道关闭时用中性 Glass，开启时用 Solid 与 color，Thumb 默认中性 Solid。根与 Thumb 的 material 分别覆盖各自表面；支持 sm/default/lg，默认内置 Thumb，显式 children 替换。位移与按压过渡尊重减少动态效果。
- Slider 沿用 Base UI 的单值/范围、步长、方向、键盘、碰撞和表单行为，不复制值或逐帧拖动状态。公开 Control/Track/Indicator/Thumb/Value/Mark；默认按值数量生成滑块，命名范围端点时显式组合 Thumb。轨道为中性 Glass、选中段为 Solid 强调色、滑块为独立 Glass 与 sm 阴影，各部件 material/color 可覆盖；Mark 只显示刻度，不改变 step。

- HoverCard 使用 Base UI PreviewCard 承担悬停、键盘焦点、移入面板与延迟行为；公开 Root/Trigger/Content，延迟放在 Trigger。Content 复用 FloatingContent 的完整透明度、缩放、方向、退出与 instant 动画以及最近主题 contents Portal，默认底部居中、8px、中性 Panel、md 阴影；可选箭头复用 PopupSurface。丰富预览用 HoverCard，简短说明用 Tooltip，点击操作用 Popup。
- NumberInput 使用 Base UI NumberField 管理数值、格式、空值与中间输入；Root 拥有 name/value/format 与范围步长，Group 复用 controlMaterial 的 Glass/Flat、sm/none 阴影与统一焦点。Input 为可见文本，Increment/Decrement 沿用 Primitive 步进和禁用状态；表单使用 Field/Form。
- Toggle 使用 Base UI Toggle/ToggleGroup 管理按下、单选、多选和键盘状态，公开 Toggle 与 Toggle.Group。Glass/Flat 复用共享控件配方，按住反馈复用 MotionMaterialLayers/usePressMotion，松手立即恢复，文字不缩放；Group 仅组织布局，无独立材质。

- AlertDialog 使用 Base UI AlertDialog 承担确认语义，复用 Dialog 的表面、动画与结构，默认聚焦取消；确认由普通 Button 触发业务操作，成功后由调用方关闭，错误与提交状态不进入组件。
- Calendar 使用 @daypicker/react 管理单日与区间选择、日期计算、禁选、导航与键盘；月份年份值选择组合 Select 的 Trigger/Value/Content/Item，前后导航组合 Button，日期格保留 DayPicker.DayButton。默认中性 Panel 外壳，主月份选中格复用共享 Solid，相邻月份已选格用同色 Flat 弱化，按住复用 motion 材质，非选中格保持轻量；语言与时区由显式 props 配置，后续 DatePicker 组合这个 Calendar。责任与过渡见 [Calendar 交互设计](docs/development/Calendar交互设计.md)。
- ColorPicker 使用 React Aria/Stately 处理颜色解析、通道与二维交互；Sliders 组合 Slider，Fields 组合 Select、Input 和 NumberInput，Presets 组合 Toggle.Group，EyeDropper 组合 Button 与浏览器原生能力。根拥有受控/非受控颜色与格式，格式切换不改变颜色；连续变化与提交事件分开。输入草稿与有效颜色分离，非法草稿保留并显示错误，Escape 恢复有效值。颜色平面/轨道/色块显示真实色彩，不叠玻璃遮盖；外壳与独立滑块用共享材质，Area 按住/拖动复用 MotionMaterialLayers。Popup 由调用方组合，颜色状态可留在弹层外。布局和责任见 [ColorPicker 交互设计](docs/development/ColorPicker交互设计.md)。

- ScrollArea 使用 Base UI ScrollArea 保留原生 viewport 滚动、键盘与拖动。Root 默认仅裁切、无圆角，Viewport 与 Content 也不添加圆角；显式 material 才添加表面，实际面板在 Root 显式设置圆角，由同一轮廓裁切内容。Viewport/Content/Scrollbar/Thumb/Corner 分工，轨道在 Viewport 外保持固定几何。DOM 滚动条复用主题 scrollbar 尺寸与显隐变量，Viewport 隐藏原生滚动条并退出 Provider 原生观察；Tabs 等原先隐藏滚动条的专用控件不因此新增滑块。
- Calendar 的 plain 变体去掉外壳材质与内边距，用于 Popup 内组合；默认独立表面不变。Popup.Content width=content 按内容宽度布局，保留公共内边距与视口限制。

- Command 使用 cmdk 处理过滤、选择与键盘动作，Root 默认 Panel，plain 用于已有表面的组合。Input、Empty、Separator 复用现有组件；快捷键提示不注册全局热键，业务动作由 onSelect 回调承担。

- DatePicker 组合 Calendar、Input、Popup、Button 与 Field，日期解析使用 date-fns；输入草稿和有效日期分离，非法文本保留并显示内联错误，值/展开均支持受控。单日选择后关闭，区间允许连续选择并用完成按钮关闭；Calendar plain 与 Popup content 宽度保证一层面板表面。业务时区与语言显式传入，表单分别命名起止值。
