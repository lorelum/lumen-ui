# 实现设计

## 从公开用法推导 API

先问“调用方要控制哪个东西”，不要问“上游还有哪些 props 可以抄”。

| 能力                 | 放在哪里                        | 不应该变成什么                     |
| -------------------- | ------------------------------- | ---------------------------------- |
| 完整外观组合         | 根的 variant 预设               | 每种材质、颜色、边距的排列组合     |
| 语义色或自定义颜色   | 表面拥有者的 color              | primary/danger 这种颜色型 variant  |
| 材质参数             | 对应表面的 material             | 组件内部复制 blur/tint/shadow 算法 |
| 值、展开、选中       | 实际行为 Primitive              | 第二套 useState + effect 同步      |
| 自定义内容或渲染     | children、点式部件、render/slot | 一大串彼此依赖的布尔开关           |
| 上传、保存、模型请求 | 调用方提供数据与回调            | 在组件里硬编码业务 URL             |
| 尺寸、圆角           | 确有多种密度或形态需求的部件    | 所有组件强制提供同一组属性         |

例如 Tabs 的 variant 选整套轨道与指示器组合；List 管轨道，Indicator 管选中与运动表面。不是把“文字、图标、带图标”做成 variant，也不是仅把 Flat 当指示器选项。公开高自由度部件时用 `Tabs.Indicator` slot，根预设仍提供可直接使用的默认组合。

不要为装饰性细节增加 boolean；能通过已有 material、color 或 children 清楚表达就复用。确实不同的用途保留独立组件：Select 表达表单值，Dropdown 表达操作菜单，不能因为都弹列表就合并。

带资源生命周期的组件要检查主资源、显式备用资源、缓存完成和资源切换，而不是只盘点新增属性。保留原生事件与 ref 的完整语义，状态回调不冒充原生事件；自定义内容的 null 与省略分别处理。常用原生能力即使已经继承，也要在参数与有用的组合示例中明示。

图片放大优先复用成熟图片查看组件的缩放、拖动和焦点行为，提供可组合入口，不用通用 Dialog 加大图代替查看器，也不在示例各接一套。原图与缩略图地址分开，已有按钮使用受控入口避免嵌套；共享主题 portal、控制按钮材质与第三方 CSS 安装闭包必须一并接通。

## 目录与点式导出

单部件可以保留 `components/textarea.tsx`。出现多个独立职责时：

```text
packages/ui/src/components/
  example.tsx                 # 公共根与点式导出
  example/
    appearance.ts             # 预设选择，只引用共享配方
    surface.tsx               # 行为 DOM 与材质接线
    context.ts                # 确实需要跨部件共享的配置
    use-indicator.ts          # 独立几何/交互职责
```

按实际职责选文件，不必全部创建；`index.ts` 只做 barrel。通用逻辑只有第二个真实使用者或明确共享语义时才上移，不预建“万能组件引擎”。

```tsx
function ExampleRoot(props: Primitive.Root.Props) {
  return <Primitive.Root {...props} />;
}
export const Example = Object.assign(ExampleRoot, {
  Trigger: ExampleTrigger,
  Content: ExampleContent,
  Item: ExampleItem,
});
export type { ExampleProps, ExampleContentProps, ExampleItemProps };
```

`Primitive` 在这里代表所选内核，不是一个真实可导入模块。实现时用安装版本的具体类型。公开值仅 `Example`，不再导出 `ExampleItem` 兼容别名；Props 和独立 Hook 保持普通命名。包根入口与组件子路径都要相同。可泛型根函数应保留泛型，不用宽泛 `any` 或 `ComponentType` 抹掉 Select 的单/多选推导。

## 状态、事件与 DOM

按三层分清状态：

- **Primitive 状态**：value、checked、open、disabled、valid、键盘焦点，由内核维护。需要派生材质时从 render 回调的真实 state 读取，尤其是 Group/Field 传下来的禁用与错误。
- **外观状态**：是否展示焦点效果、拖动位置等；只在 Primitive 没提供所需信息时补充。坐标存在 ref/CSS 变量，不逐帧触发 React 渲染。
- **业务状态**：保存结果、服务器错误、消息历史，由调用方维护。

焦点反馈接 `shared/use-control-focus.ts`，详见 [控件焦点机制](../../../../docs/development/控件焦点机制.md)。输入用 input 策略保持真实编辑焦点，Select 用 select 策略组合 Primitive open 与键盘可见焦点，Button/离散选择控件用 button 策略。多部件表面用 within；portaled popup 不算该表面的 DOM 后代。React Aria useFocusRing 统一交互方式，组件不再自行采样 :focus-visible 或监听 document。保留 Primitive 焦点恢复，不用 blur 消除鼠标操作后的光圈；只读 popup Input 根据实际 aria 语义走选择策略。

`useMaterial` 返回的不仅是 style/className，还有指针事件与 data 属性。展开后必须合并事件，不能用一次 `{...props}` 抹掉共享交互。函数形式 className/style 必须用实际 state 求值；ref/render 留在真正可聚焦、可输入或触发的元素。具体写法见 `assets/control-surface.tsx`：在独立 React 组件内调用 Hook，经 `useRender` 回到 Primitive 的同一个 DOM，不新增包裹层。

`render` 是扩展真实元素，不是往外再套一个任意 div。若替换成链接，沿用 Primitive 的 nativeButton 等契约；示例不能因此真的离开页面。

## 输入与表单

Input 的现有外层是因为原生输入不能承载共享伪元素边缘。新输入类组件先确认 DOM 能力，再决定结构：

| 内容                                                | 归属                          |
| --------------------------------------------------- | ----------------------------- |
| `name/id/value/defaultValue/required/readOnly`、ref | 原生输入/Primitive 的行为元素 |
| 材质、阴影、轮廓、disabled/invalid 的外观标记       | 真实表面                      |
| Label、描述、内联错误的关联                         | Field/Form 与 Primitive       |
| 保存、跨字段业务校验、服务端 errors                 | 调用方和 Form 公开入口        |

用现有 `Field`、`Form`，不引入新表单框架。现有 Input/Checkbox/Select 不重复包 Field.Control；没有 Field 集成的原生或自定义输入才通过它接入，并核对实际类型。不要只加 `aria-invalid` 就宣称支持 Form 的提交与校验。

输入、选择触发器和数字字段的几何先用 `shared/form-control.ts`，具体规则见 [表单控件布局](../../../../docs/development/表单控件布局.md)。它拥有同名 size 的高度、padding、字号、leading、圆角、错误标记和图标操作尺寸，不负责 Primitive 的值、焦点或 DOM。Input 表面使用 flex 消除 baseline 尾部空隙；组合尾部操作使用共享 anchor、actions 和文本预留，不用 top/translate 微调。Combobox 的可增长高度与 NumberInput 的步进留白是明确布局差异，不复制整套规则，不新增第二套公共 InputGroup。DatePicker/Cascader 直接组合 Input，保留实际 input 的 ref/render。

错误反馈从真实 valid/aria-invalid 派生，外层同步错误色；正常与错误焦点保持同一轮廓宽度。默认提交校验显示 Field.Error，不能弹浏览器气泡。Label 点击应聚焦真实输入；提交应包含它的值。

### Textarea 的工作示范

这是一份实施推导示例，不要求本任务创建 Textarea：

1. 最小用法是一个带标签的多行输入；发送、模型选择和附件是 PromptInput 的职责，Textarea 不处理 Enter 发送。
2. 继承输入本身的 rows、value、onChange、disabled、readOnly 等，增加自适应能力前先决定是否限制行数及超过后由谁滚动，不顺手增加 size/color 全家桶。
3. 复用 Input 的 Glass/Flat 配方、默认染白与错误焦点；不能复制其固定高度外层和绝对定位内层，否则内容无法撑高。
4. 查已安装 Primitive 是否支持 textarea/Field 接入；复用官方支持路径，不假定把 Input 的 type 改掉就行。
5. 若采用测量，输入、受控 value 更新和可用宽度变化都应刷新高度，删除内容必须收缩；先复用浏览器或现有能力，不新建全局尺寸服务。
6. 文档最小例不带聊天业务；分别展示自适应、禁用、只读、受控和表单错误。校验例操作后应看到内联错误，修正后可提交。

## 浮层

HoverCard、Popup、Tooltip 分别使用 PreviewCard、Popover、Tooltip 内核，Select/Dropdown 提供各自的选择和菜单行为，不能用一个内核替代所有语义。丰富链接预览、点击交互面板、简短操作说明分别设计示例，不把 Popup 的 hover 模式当作另两种组件。

- Root 由 Primitive 控制，Content 组合 Portal/Positioner/Popup；传 `portalContainer ?? 最近主题容器`，不要默认挂 body 丢掉局部 theme。
- Portal 自身的包装 div 默认用 `contents`，不参与父布局；只给 Provider 的 `theme-portals` 宿主加 `display: contents` 不够。宿主透明后，Portal 包装仍会成为父级 flex/grid 的布局项；即使高度为 0，也会触发 gap，使居中内容移动半个间距。沿用 Dialog/Popup 的包装方式，公开 Portal 与 Content 内部路径共用实现；不要在示例补 padding 或改对齐来掩盖。
- Select/Dropdown/Combobox/HoverCard/Popup/Tooltip 的 Content 使用 `shared/floating-content.tsx`，传入各自的 Portal、Positioner、Popup 元素；该组件集中主题回退、contents、材质与函数 className/style 合并，以及既有完整动画。Select/Dropdown/Combobox/HoverCard 保留 150ms、fade/zoom-in-95、fade/zoom-out-95、按方向进入、transform-origin 与退出 forwards；Popup/Tooltip 保留 starting/ending 的 opacity/scale transition，Tooltip 独有的 Positioner 平移也由其外观配置持有。外观配置保留尺寸、圆角、定位、阴影、方向幅度、overflow 和 instant 差异，不能以共享为由简化效果或改写默认值。HoverCard/Popup/Tooltip 通过 useFloatingSide 共用逻辑方向转换，公开 Props 仍从各自 Primitive 派生。Dropdown.Portal 同样复用 FloatingPortal，不另建 open/焦点/选择状态。
- 定位使用内核的 side/align/offset/collision 能力。需要视口坐标时用 fixed，不在关闭后 scrollTo 把页面跳动掩盖掉。
- 浮层表面复用 `shared/floating-material.ts` 的配方和选项；不从组件抄一份 tint/shadow 常量。
- 有箭头时复用 `shared/popup-surface.tsx` 完整轮廓。独立三角形加矩形会留下接缝和双高光。Tooltip 默认有箭头，Popup 默认没有，这是用途决定的默认值。
- 动画使用内核的起止状态，完整保留已有进入与退出效果，退出结束后不能闪回。Combobox 与 Select/Dropdown 复用同一组 transform 关键帧，让位移和 scale3d 连续参与动画；Tailwind 的 scale-* 使用独立 scale 属性，仅写 transition-[opacity,transform] 不会过渡它，不能通过删除缩放解决。菜单 instant 和减少动态效果遵循原行为。定位演示将选中值与本次 placement 分开，在下次打开时才使用新方向。
- 焦点和事件继续由 Primitive 管。Select 打开时用 open 状态保持触发器反馈；鼠标关闭与键盘可见焦点要区分，不能强行 blur 破坏焦点返回。
- Dialog 正文滚动与整窗滚动分清；嵌套层分别有遮罩，长内容例必须真的超过可用高度。

## 运动与滚动

这里适用于 Tabs、分页、共享提示等实际有移动效果的部件，不给所有组件新增动画。

一般内容局部滚动优先组合 ScrollArea，Root 默认没有圆角与材质，实际面板显式设置。Viewport 保持真实滚动 DOM 与 ref，Content 可通过 render 复用已有语义节点；不能用额外包装改变表格固定行列或列表排序边界。Tabs 的隐藏滚动条、箭头与 Indicator 几何，以及 Select/Combobox/Command 的专用列表、Drawer 的手势滚动继续归原内核；原生输入文本滚动和单纯 overflow 裁切不迁移。具体清单见 [滚动区域复用](../../../../docs/development/滚动区域复用.md)。

移动表面与按住反馈先查 [控件运动规范](../../../../docs/development/控件运动规范.md)。主题 `--control-motion-duration/easing` 统一时序，默认活动配方用 `controlMotionMaterial`；需要静止/选中/活动层时组合 `shared/motion-material.tsx` 的 `MotionMaterialLayers`，按住标记用 `shared/use-press-motion.ts`。不要在各控件复制 Clear 参数、曲线或另建一套定时阶段。已有 Primitive dragging 直接驱动活动态，坐标继续归原内核。Radio 只有局部放大反馈，Switch/Slider 只放大滑块材质而不带动轨道和内容；几何大小与提交语义按用途保留差异。

- 让唯一指示器持续挂载，变位置与尺寸，不在新旧 item 间重新创建材质。文字不跟着缩放。
- 普通切换同步启动位置、尺寸和材质变化；按住保持交互态，松手立即恢复并提交状态，不等一次动画结束再开始下一段。
- 拖动只改变临时位置，松手才提交选择；取消回到真实选中项。快速连续操作从当前绘制状态接续。
- 宽度根据实际选项测量。Tabs 不恢复 uniform/stretch 枚举；按当前 allowOverflow 与 Indicator 约定处理固定扩展量。
- 滚动视口、轨道和外侧按钮是不同层级。按钮不跟内容滚，不通过反向 transform 补偿错误结构；只在真实溢出端做渐隐蒙版。
- 横纵分开确认几何：纵向不是把横向所有 full 尺寸原样旋转；线形指示器对应线形轨道，不是卡片轨道配一条线。
- `prefers-reduced-motion` 关闭形变与过渡，状态切换仍然可用。

## AI 与 Pro

工具展示预设位于独立扩展包 `@lorelum/lumen-ui-tool-presets`，消费者显式安装 `@pierre/diffs`；主包与 shadcn 闭包不引入它。Read 在调用行显示文件名、提示完整路径，详情只显示内容；Edit 使用真实 diff 与解析后的增删统计；命令行已有输入时详情只展示输出。宿主显式适配 payload，不猜工具名称、不统一堆输入/输出 JSON。主包 renderTarget 只定制文件名等目标内容，名称和耗时保持普通文本；renderLabel 在完整默认 Shimmer 外组合静态统计。路径 Tooltip 与下划线只作用于目标，使用自定义标签时不附加原生 title，避免双提示；名称与目标仍共用单一 Shimmer，不复制光效或 Disclosure。

基础组件解决通用能力，Pro 组合完整交互；具体依赖看 roadmap，不在实现时另建同功能原子组件。核心通过数据、回调和 slot 接入，不强制 AI SDK、Next.js 或厂商协议。

Agent Pro 先按真实工作量规划，再决定 API：一轮几十到上百次工具调用按连续阶段默认收起，阶段展开后看紧凑调用行，再按需挂载单次结果。正文、宿主提供的 raw Thinking 或 summary 与工具按原序交替；显式隐藏 Thinking 后可合并因此相邻的工具，但不能跨正文、压缩标记或自定义内容；并行完成只更新原记录，Agent 再次调用保留原失败并使用新 ID。ToolCall 是执行记录，不提供人类手动重试或取消单个工具的默认入口；错误后的再次调用由 Agent 决定，复制和查看记录仍可组合，整轮停止由 PromptInput 承担。单次完整工具展示是可选用法，不作为整个会话的默认结构。

一次模型请求可 batch 发出多条独立工具，保留各自 ID、输入、结果与状态，不把 batch 当一个工具。组摘要根据宿主明确提供的活动分类与统计单位生成，不要求逐条人为描述、不解析工具名猜意图。文件计数需有资源依据，未知数量就展示调用数量。参数流入与执行等待、运行、成功、失败、取消分别表达。详情回调保留 payload 泛型，Read 可组合 CodeBlock，Edit 接成熟 Diff 或已有 diff 高亮，Web 搜索接链接结果，不把所有结果强制 JSON。Reasoning 区分 raw 与 summary；只有标题时不做空展开，运行复用 Shimmer，完成耗时由宿主提供。上下文压缩是独立事件，显示进行中/完成/失败，不隐藏在 Thinking 里。

设计列明源码依赖、安装闭包和应用组合三种关系，按依赖交付。Conversation 的正常入口需要直接组合 Message、Reasoning、ToolCall 和正文渲染，不只提供滚动壳；模型选择需要完整默认条目与搜索，不能把每个标准布局都留给示例自己拼。输入的键盘和按钮共用提交判定，停止、运行、草稿可提交是不同事实；模型、推理档位与权限分别由宿主配置。

默认摘要行、公开过程说明与计划步骤不逐项铺卡片。工具行左侧保留工具身份图标，展开箭头放右侧；状态另行显示，不在左侧重复叠箭头与状态图标形成目录树。计划展示当前步骤与完成数量，不把步骤数伪装成耗时百分比；普通文件入口复用 Attachment，文件阅读是应用按类型组合已有组件。每个 Pro 先写正常路径、状态、公开用法和文档能力覆盖，再实现和实装；不能以一个通用原子的薄包装或几张静态卡片作为完成标准。

AI 用量展示先确定在输入工具栏、消息尾部还是预算区域使用；小圆环、纯文字和条形布局可以有完整预设，但计数、比例和余额应共享同一份预算状态。圆环组合现有 Progress.Circular，不复制 SVG 或进度算法；数值文字不因为是 AI 组件就强加 Badge、玻璃底座或大面板。未知上限不虚构百分比，超限数值不随轨道一起截断。流光短文本保留完整字形底色，暂停与业务完成分别表达，动画不推断请求结果。

| 部件             | 拥有                                       | 不拥有                         |
| ---------------- | ------------------------------------------ | ------------------------------ |
| Message          | 单条消息内容、操作入口、展示状态           | 会话数据库、请求重试策略       |
| Conversation     | 有序消息与过程组合、锚点、跟随和历史位置   | 模型连接、消息持久化           |
| PromptInput      | 草稿、发送/停止入口、附件与工具栏组合      | 上传服务、模型执行             |
| ToolCall         | 结构化活动摘要、调用统计、按需展开真实结果 | 工具执行、会话分段与请求重试   |
| ToolConfirmation | 待处理/处理中/结果的展示和回调             | 服务端授权、工具执行与幂等裁决 |
| Reasoning        | 宿主提供的原始 Thinking 或 summary         | 编造模型内部思考               |

只更新变化的消息内容，不因 token 到达重挂载整条消息或抢走用户滚动。取消请求不等于服务器确认取消；UI 不能用超时猜成功。Markdown 使用成熟流式渲染并保持适当内容隔离，不默认执行原始 HTML；运行生成代码需要宿主提供隔离边界，不能借组件开发顺手搭执行平台。
