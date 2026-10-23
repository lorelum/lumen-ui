# LumenUI 开发规则

## 项目与目录

- 品牌名称为 LumenUI，仓库和目录为 `lumen-ui`，组件包为 `@lorelum/lumen-ui`。仓库保持 private；公开仓库、发布 npm、部署和推送须有任务授权，构建不等于发布。
- 使用 Bun、严格 TypeScript、OXC。文档站使用 Vite、TanStack Router、Fumadocs，不使用 Next.js。
- `packages/ui` 维护 shadcn / Base UI 组件及工具；`packages/theme` 是主题、材质参数与 Tailwind 语义映射的唯一来源；`apps/site` 维护文档与材质调参页；`apps/playground` 组合真实组件演示 Dashboard。
- 按功能组织目录，区分 model、view-models、views；一个文件负责一件事，不靠拆文件代替模块划分。演示状态留在应用，不进入组件包。
- React 为 peer dependency，产物不内置 React，不泄漏源码 alias。scoped 与 unscoped 包共用源码，只在临时打包目录改包名，不维护第二套组件。
- 组件包不引入文档站、业务 Router、认证或权限框架，不请求业务接口。不为假设中的扩展预建框架，不保留已废弃 API 的兼容分支。

## 组件开发

- 新增或调整组件前阅读 [组件开发规范](docs/development/组件开发规范.md)。先确定真实表面、行为元素、默认材质与阴影，再实现；调用共享 Hook 不等于完成主题与材质接入，必须检查颜色来源、属性合并和实际绘制。

- 基于 shadcn 的 Base UI 路线，保留标准组合、交互和类型。按需通过官方 CLI 查 `info`、`docs`、`dry-run`；更新先看 diff，不批量安装、不覆盖已有定制。
- 优先组合现有组件。外观通过语义变量、variant、material 表达，不在文档或 playground 用 className、选择器偷偷覆盖组件颜色、字体、圆角。
- Button 的外观与颜色分开：variant 为 `solid`、`glass`、`clear`、`flat`，color 支持 `default`、`primary`、`danger` 和任意 CSS 颜色（含 CSS 变量），默认 solid + primary。不保留旧的 primary、secondary、danger variant 兼容分支。其他组件的同名 variant 不受此限制；不照搬 shadcn 的变体清单、不为数量添加样式。
- Button 的 solid 使用实色强调材质，glass 使用 balanced，clear 使用 clear；flat 使用语义色淡填充与同色文字，没有边缘反光与模糊，不使用外部阴影。color 同时作用于材质填充与文字，不能只改文字色；颜色从主题材质预设解析，不在页面复制蓝色、红色值。显式 material 完整覆盖 variant + color 的默认材质组合。
- 同种非强调表面的语义色共用 OKLCH 明度与色度上限，参数由主题管理；不按颜色单独试透明度或给 Default 添加亮暗特判。文字色与表面色分别控制，不能直接用相同品牌原色叠在一起。
- Input 使用 `glass`（默认）与 `flat` 两种表面，尺寸为 `sm`、`default`、`lg`；原生数字 size 用 `htmlSize`。保留 Base UI 的 onValueChange、render、函数形式 className/style 和原生表单属性。禁用、只读、错误使用标准属性，不另造状态 API。Input 用真实外层承载共享材质与边缘，内层透明原生输入覆盖整个表面；ref、render、事件和表单属性留在原生输入，className/style 维持外层几何与输入内边距。Button 与 Input 的 Glass/Flat 共用 controlMaterial 配方，不在各组件另调染色或复制材质参数。
- 有独立表面的控件自带合适的材质；结构、文字与内容部件不层层重复铺玻璃。材质作用于组件真实表面，不通过示例外包一个玻璃容器伪装支持。
- 材质外部阴影通过 `useMaterial(material, { shadow })` 选择大小：sm、md、lg 分别读取 `--shadow-sm`、`--shadow-md`、`--shadow-lg`，none 关闭外部阴影；省略时使用材质自身 shadow 参数。组件按所需层级选择默认大小，不按组件 data-slot 在主题里维护名单，不用 shadow-lg 等独立阴影覆盖材质。边缘反光与外部阴影分开，嵌套材质不得继承父层的阴影大小。
- 自定义 React 组件与库内组件使用同一个 `useMaterial`。合并材质返回的 className、style 和组件自己的值，支持原有 ref、事件、无障碍属性，不丢失 Base UI 状态与函数形式的 props。
- Dialog、Select、DropdownMenu 默认使用最近 LumenProvider 的 portal 容器；显式 portalContainer 优先。弹层继承所在主题，不要求调用者为每个组件重复添加 Provider。
- 图标通过 `data-icon` 表达位置，尺寸由组件控制。图标按钮有 aria-label，Dialog 有标题，输入有标签。演示操作必须实际改变状态，不添加无效按钮或假分页。

## 主题与材质

- 只维护一个具名主题 Linen（`linen`），支持亮暗模式。预设、颜色方案、圆角是不同配置，组件不判断主题名。
- 品牌来源为 `--brand`，默认 `#007AFF`；`presets/palette.css` 派生品牌色阶与低色度中性色阶，`presets/linen.css` 统一映射亮暗语义色及材质染色，`foundation.css` 映射 Tailwind。只改品牌色即可联动背景、文字、边框、主操作与 Panel；danger、成功、警告保留独立语义色。不要另写 JS 配色表或在材质预设中复制 hex。Solid Default 保留白底深色文字，按钮阴影亮黑暗白且几何参数一致。
- 主题以 `.lumen-ui` 为作用域，dark 类控制暗色。React 原生接入使用 `LumenProvider`、`defineTheme` 和 `useMaterial`；应用外层配置一次，普通组件用法不重复包 Provider。
- 主题变量的 `default` 同时作用于亮暗模式，`light`、`dark` 仅覆盖对应模式。材质定义中两种模式共用的字段直接写在定义上，再由 light / dark 覆盖；组件显式传入的参数最后覆盖。
- 六个内置材质为 `clear`、`balanced`、`tinted`、`danger`、`panel`、`smoked`，以共享预设列表为准。具名自定义材质通过 extends 和 MaterialRegistry 扩展，不复制渲染实现。
- balanced 的默认染色来源使用品牌色阶，由共享控件配方限制最终明度与色度；不能先用低色度 neutral 色阶再期待控件配方恢复品牌染色。Input 默认不带品牌色相：Glass 通过 --material-input-tint 在亮色使用白色、暗色跟随共享玻璃明度；Flat 使用 controlMaterial 的亮暗明度，不把玻璃的白色直接用作不透明填充。仍共用透射和边缘规则。显式 material 保留预设或自定义染色，不在组件内补品牌色。
- clear 是低填充、低模糊的通透玻璃，仍有轮廓与反光；balanced 有更明确的填充与雾面感。不能只靠模糊区分两者，纯色背景上也要能看出层级。
- tinted 与 danger 共用不透明强调材质结构，只改变语义色。预设参数由 theme 统一管理，文档、组件和调参页不能各自维护一套默认值。
- 边缘采用沿轮廓变化的渐变反光和向内消退的柔光，不做等宽纯色描边。上缘为主光，下缘更弱；默认高光克制，避免过亮光圈。edgeSoftness 调整反光柔化，blur 只控制背景模糊；检查缩放时的接缝与 1px 问题。
- 材质共用 hover 光，不增加点击局部强化；Button 额外提供按住时的整面高亮，松开后恢复，不保持点击状态。触屏在接触、移动时显示同一柔光，手指移动时持续跟随，松手或实际触摸取消时清理；不在触摸触发的 pointercancel / pointerleave 中关光，不阻止页面滚动。所有材质共用宽范围、低峰值、没有明显亮核的圆形柔光；半径使用固定 px，不随组件宽高拉伸，中心对齐实际指针位置。所有有材质的表面默认开启，包括容器与原生输入控件；interactive: false 可显式关闭，禁用控件不响应。组件组合事件，保留原有行为；嵌套材质各自响应同一指针位置，移入子按钮时保留父面板光效，不能按最近材质排除父层。光效绘制在背景层，不依赖输入控件无法稳定显示的伪元素。指针位置用 ref 与 CSS 变量更新，不随 pointermove 触发 React 渲染；减少动态效果时关闭跟随与形变。
- 聚焦反馈使用公共 React 组件 MaterialFocus，由真实焦点状态控制 active。聚焦直接增强材质已有轮廓与内侧反光，淡色表面与柔光作为辅助，不另画第二圈边框；编辑期间静止，只在进入/退出时过渡。Flat 只保留细轮廓与表面反馈，不显示内侧玻璃反光或外侧柔光。颜色、表面提亮、柔光、过渡分别由 --focus-color、--focus-surface-light、--focus-shadow、--focus-duration 配置；彩色柔光使用 currentColor，跟随控件状态。Input 的正常与错误聚焦使用同一套材质边缘，错误仅换危险色，轮廓不改变宽度或位置；自定义焦点层与基础 outline 互斥，保留强制颜色模式的系统提示。Input 用原生焦点事件驱动，不能假定缺少 Base UI Field.Root 时 state.focused 仍可靠。不要把焦点自动等同于业务选中状态。
- mode 由用户选择的亮暗主题决定，与预览底图独立。白、黑、彩色背景只用于观察同一材质的透出效果；切换底图不改变 mode、组件属性或材质参数，组件不读取预览背景来分支处理样式。不宣称支持背景像素采样或亮度感知。
- 复杂材质由 theme 的共享 CSS 实现，不能用低收益的参数、额外滤镜或重复阴影堆积效果。动态背景沿用 WebGPU 与静态 SVG 回退，保留暂停、速度、幅度控制和减少动态效果设置。

## 样式实现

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
- 组件文档先安装，再用法与示例，最后参数表。材质用法属于各页 MDX 正文，由文档作者按组件实际适配与表面用途选择示例和位置；不统一追加尾部材质区，不要求每页展示全部预设，也不通过遍历全局预设列表自动扩充示例。完整预设说明放在主题的材质文档，不把同一组件层层套材质。
- 安装命令复用 ComponentInstallation，传组件名称即可。只提供命令安装，不恢复 Manual；默认 bun，提供 pnpm、npm、yarn，支持 shadcn CLI 和包安装。公开命令使用配置的正式 registry 地址，不从浏览器 localhost / origin 拼出发布命令。
- 示例可见文字根据正在展示的属性决定，英文首字母大写：variant 用 Primary、Secondary，尺寸用 Small、Large，材质用 Clear、Balanced 等，禁用用 Disabled。图标或业务交互示例用对应操作文案，不把所有文字都写成 variant。
- 交互预览、源码展示、每页 Markdown 与 llms 全文共用真实 TSX 源码。AI 读取 Markdown 时必须能看到代码、安装命令与参数，不能只剩 ComponentPreview 等组件标签，也不手工维护第二份示例。
- 预览在上，展开代码在下，代码使用 Fumadocs / Shiki 高亮。控制间距，不在代码末尾额外留空行；源码空行服从 formatter，不手工添加装饰性空白。
- 预览右上角保留白、黑、彩色背景切换；彩色背景复用 Lumen 的 tahoe-flow.svg。单个预览设置不改变全站主题，不在示例内部重复添加亮暗开关或带背景的外壳。
- 复制 Markdown、查看 Markdown、代码复制等使用 Fumadocs 官方组件和惯例，不自造重复控件。
- 首页以同源 iframe 展示真实 Dashboard，下面提供外观调整，不复制 Dashboard 实现。iframe 消息核对 origin、source 和设置类型，调整外观不刷新整页或丢失演示状态。
- Dashboard 使用固定视口壳、可折叠侧栏和固定 navbar，只有 main 滚动，保留移动端可用布局。

## 验证与交付

- 验证与改动匹配，优先类型检查、lint、构建和真实使用路径。不要为样式写大量单测、只断言源码文字的测试，或反复做没有新增信息的验证。
- 不例行打开浏览器或新 tab；需要实际交互验证时复用已打开页面。文案或参数调整无需为此操作浏览器。未观察视觉效果就如实说明，不把构建成功说成视觉验收。
- 源码 typecheck 不依赖已有 dist；声明构建按依赖顺序读取已构建包。修改 workspace 的导出或类型解析时，从没有本地产物的检出验证 CI 顺序。
- 打包配置改变时安装真实 tgz 检查。提交前检查暂存列表与完整 diff，扫描秘密与私有运行数据，排除 node_modules、产物、缓存、日志、截图、环境文件和机器配置。
- 不丢弃工作区中已有修改，不把历史改动冒充本次新增。用户要求提交此前迭代时一并审查后纳入；commit 与 push 分开报告，核对远端分支后才声称推送成功。
