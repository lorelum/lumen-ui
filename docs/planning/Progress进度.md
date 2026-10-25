# Progress 进度

本文约定横向 Progress 与 CircularProgress 的组件、材质和文档设计。目标是让已知进度、不确定进度与自定义内容都能直接使用，同时保留 Base UI 的数值和无障碍语义。

## 核对结果

- `packages/ui/src/components/progress.tsx` 中，Root 无条件追加 Track 和 Indicator；调用者显式提供 Track 时会出现第二条轨道。Root 的 `material` 只传给轨道，含义不适用于整个组件。
- Track 默认是 `bg-muted`，只有显式传 material 才调用到有效材质；Indicator 使用普通 `bg-brand`，未接入公共材质和染色。
- Indicator 使用 `transition-all`，但没有不确定进度的动画。Label、Value、Indicator 的函数形式 className 没有按 Base UI 的 state 调用。
- 安装版本的 Base UI Root 已负责 min/max 归一化、数值限制、百分比格式化、完成状态和 ARIA；Indicator 直接读取同一份百分比。无需另写计算公式或同步状态。
- Base UI `value` 必填，`null` 表示不确定进度；`ProgressValue` 默认在此状态不显示百分比。其 children 接受回调或 null，不是任意 ReactNode，现有参数表需要纠正。
- 真实调用者包括 Dashboard 的项目表格与详情对话框，都是简写的数值进度。仓库没有调用方使用 Root.material；有标签的用法在旧文档示例中。

## 本阶段需求

| 能力       | 行为与边界                                                                                           |
| ---------- | ---------------------------------------------------------------------------------------------------- |
| 确定进度   | value、min、max 沿用 Base UI；0 不留下假进度亮线，100% 填满轨道且不越界；中间值与文字、ARIA 一致     |
| 不确定进度 | 使用 value=null；显示两段错时穿行的进度段，不虚构百分比；切回数值时停止循环动画                      |
| 尺寸       | size 为 sm/default/lg，轨道高度为 4/6/10px；默认圆头，宽度由布局决定                                 |
| 颜色       | 默认 primary；语义色及 CSS 自定义颜色走共享 MaterialColor 与 controlMaterial，不复制颜色表或混色公式 |
| 标签与数值 | 支持最小的无可见标签形式，以及 Label/Value 组合；没有可见 Label 时提供 aria-label                    |
| 材质       | 轨道与进度段各自拥有表面，支持独立替换；标签与数值不叠加玻璃                                         |
| 动画       | 确定值仅在宽度变化时过渡；首次显示直接呈现真实值；减少动态效果时关闭宽度动画和循环移动               |
| 安装与文档 | shadcn registry 可安装，真实 TSX 同时服务预览、代码与 Markdown；每个示例围绕明确能力                 |

进度展示不是操作控件：不开鼠标跟随光，不加按压反馈，不使用外部阴影。完成时不自动变绿，也不自动消失。失败、暂停、重试由调用方的状态与操作负责；可以显式换颜色和标签，但不新增一套业务状态机。

分段步骤、缓冲进度和自动模拟计时器不进入本阶段。只有单独出现对应场景时再设计，避免把 Progress、Spinner 和 Steps 混成一个组件。

## 默认外观与材质职责

提供一套默认外观，不为了增加选项堆多套 variant。

- **Track**：中性 Clear 材质，只承担完整轨道；不会因为 Root.color=primary 就整条染蓝。
- **Indicator**：复用 `controlMaterial("solid", color)` 的实色强调材质，默认品牌蓝；保留公共的边缘反光。进度小于 100% 时，未完成部分与填充段应能在白底、暗底和彩色底清楚区分。
- 两个表面都通过 `useMaterial(..., { interactive: false, shadow: "none" })` 绘制。没有 bg-muted/bg-brand 再覆盖材质，也不在示例里改内部颜色。
- 自定义透明玻璃进度段可以在 Indicator 上传 material="balanced"；材质名字和共享参数是调整入口，不另做 Progress 专用玻璃配方。
- Track.color 默认 default；Indicator.color 默认继承 Root.color。实例 material.tint 优先于 color，继续遵守公共解析顺序。

尺寸值是第一版实现的起点，尤其需要检查 sm 的 4px 表面是否仍清晰；校准只调整统一尺寸定义，不根据预览背景分支处理。

## API 与组合方式

保留现有具名导出，不额外引入命名空间别名。

| 部件              | 自己负责的属性                                      | 继续继承                                                                                       |
| ----------------- | --------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| Progress          | size、color、简写默认组合                           | Base UI Root 的 value、min/max、format、locale、getAriaValueText、ref、render、className/style |
| ProgressTrack     | material、color；没有 children 时提供默认 Indicator | Base UI Track 的属性                                                                           |
| ProgressIndicator | material、color                                     | Base UI Indicator 的属性                                                                       |
| ProgressLabel     | 标签内容与布局                                      | Base UI Label 的属性与关联行为                                                                 |
| ProgressValue     | 数值内容与布局                                      | Base UI Value 的 children 回调与属性                                                           |

公开类型：

```ts
type ProgressSize = "sm" | "default" | "lg";
type ProgressProps = Omit<ProgressPrimitive.Root.Props, "color"> & {
  size?: ProgressSize;
  color?: MaterialColor;
};
type ProgressTrackProps = Omit<ProgressPrimitive.Track.Props, "color"> & {
  material?: MaterialInput;
  color?: MaterialColor;
};
type ProgressIndicatorProps = Omit<ProgressPrimitive.Indicator.Props, "color"> & {
  material?: MaterialInput;
  color?: MaterialColor;
};
```

组合规则明确为两条，不遍历或猜测调用方的 React 子树：

1. Root 未传 children 时，提供一个默认 Track；显式传 children 时只渲染这些内容，不额外追加轨道。
2. Track 未传 children 时，提供一个默认 Indicator；显式传 children 时使用调用方提供的进度段。显式 children=null 表示不渲染该默认内容。

最小使用保持简单：

```tsx
<Progress value={60} aria-label="上传进度" />
```

带标签时明确写出 Track，不依赖隐藏的追加逻辑：

```tsx
<Progress value={60} className="w-72">
  <ProgressLabel>上传文件</ProgressLabel>
  <ProgressValue />
  <ProgressTrack />
</Progress>
```

需要调整两层材质时，直接操作对应部件：

```tsx
<Progress value={60} color="primary" aria-label="上传进度" className="w-72">
  <ProgressTrack material="clear">
    <ProgressIndicator material="balanced" />
  </ProgressTrack>
</Progress>
```

不保留 Root.material 的旧入口，也不新增 Root.trackMaterial/indicatorMaterial 两套转发参数。组合形式已经提供准确的表面所有权；Root 只给出整组的尺寸与进度段默认颜色。

数值格式优先使用 Base UI 的 format/locale。自定义数量文字使用 ProgressValue 回调，并让 getAriaValueText 给出同样含义。例如总量为 500 时，value=250 应呈现半条进度，文字可以是“250 / 500”，不能把原始数量误当作百分比。回调收到的原始值不能代替 Base UI 的归一化结果去设置条形宽度。

## 渲染、动画与代码组织

一次更新由应用传入 value 开始；Root 交给 Base UI 统一计算，Indicator 使用 Base UI 给出的宽度和 data-progressing/data-complete/data-indeterminate，Value 读取同一上下文格式化文本。LumenUI 的上下文只携带 size/color，不复制 value，不运行计时器、不读私有 Base UI Context。

Root 使用稳定的两列布局容纳 Label/Value，Track 跨整行；没有标签时不产生额外空行。已有 Dashboard 表格里的 w-20 进度条仍能直接嵌入紧凑布局，实施时显式选 sm。

轨道和进度段分开处理绘制与裁切：Track 的材质表面保留自己的轮廓，内部裁切区限制填充段；Indicator 的 Primitive 拥有真实百分比宽度，内部材质层受其裁切。这样 0% 不会因为零宽元素的边缘阴影留下亮线，也不必添加虚假的最小宽度。

确定值仅对 width 设置短过渡，不用 transition-all，也不从 0 播放虚假初始增长。不确定状态沿用 WinUI 原始两秒循环的相对时序，默认周期放慢为三秒。横向使用 40% 与 60% 两段，分别在周期的 0–75% 和 37.5–100% 穿过轨道，位置使用 cubic-bezier(0.4, 0, 0.6, 1)，仅 transform 动画，不逐帧调整布局宽度。圆形每周期线性旋转 900°；前半周期从短弧增长到半圆，后半周期尾端追上前端缩成短弧，trim 也线性变化，不用 ease-in-out 使端点减速。只有实际未知进度才运行动画。减少动态效果时将短段静止显示，仍保留未知进度语义。颜色与材质不随动画阶段改变。

| 文件                                                | 职责                                                                                               |
| --------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `packages/ui/src/components/progress.tsx`           | 五个公共部件、Base UI 组合、默认子内容、ref/事件/函数 props 合并                                   |
| `packages/ui/src/components/progress/appearance.ts` | 尺寸映射与静态表面选项；材质选择在对应部件直接调用共享 controlMaterial/useMaterial，不复制着色算法 |
| `packages/ui/src/components/progress/context.ts`    | 每个 Progress 实例的 size/color 配置，仅传配置，不维护进度状态                                     |
| `packages/theme/src/materials/progress.css`         | 作用域限定在 Progress 的不确定动效及减少动态效果规则；普通布局继续用 Tailwind                      |
| `apps/site/src/examples/progress/`                  | 按能力组织可运行 TSX，不向组件包放演示数据或计时器                                                 |
| `apps/site/content/docs/components/progress.mdx`    | 安装、用法、能力示例、参数表                                                                       |
| `scripts/registry/items/components.ts`              | 注册 Progress 与内部模块，补充对应样式和监听入口                                                   |

共享样式进入 theme.css 和 registry 的公共样式入口，避免仅文档站能看到动效。增加颜色或调整品牌色时走现有主题；改变条形高度时只改 appearance 尺寸映射；修改业务进度算法时只改调用方，组件和动画不感知项目任务模型。

## 文档示例与迁移

文档用七组示例覆盖能力，不为每个属性单独放一块重复预览：

1. 基本用法：一个真实数值，无额外按钮；带标签的组合直接紧邻说明。
2. 进度变化：可操作地改变数值、重置，包含 0 和完成状态；不自动推进，也不把示例冒充真实下载任务。
3. 不确定进度：value=null，并能切回确定值，验证循环停止和文字切换。
4. 尺寸：Small、Default、Large，统一进度值方便比较。
5. 颜色：Primary、Success、Danger 与一个 CSS 自定义颜色；状态颜色由应用显式指定。
6. 数值与格式：非 0–100 的范围、数量文字和可访问文本保持一致。
7. 材质组合：分别调整 Track 和 Indicator，展示透色与层级；只选适合该表面的材质，不自动追加全局材质列表。

实施时删除旧的 `examples/progress.tsx`，迁移所有 MDX 引用；纠正参数表中 material 归属、Value.children 和函数 className/style 类型。Dashboard 的两个简写调用继续使用 value/aria-label，表格进度调整为 sm；旧标签示例迁移到显式 Track。没有双版本导出，也不保留无条件追加轨道的兼容分支。

## 实施顺序与验收

1. 完成组合规则与默认表面，接入尺寸、颜色、类型及 registry，迁移 Dashboard。
2. 实现确定值过渡与不确定动效，验证 0、完成、非默认范围及减少动态效果。
3. 编写七组文档示例，核对安装产物，再走真实页面操作。

行为检查重点：白/黑/彩色背景使用同一组组件参数；亮暗模式都能读出完成比例；0 无残留、100 无越界；反向数值变化可以正常更新；短进度条与大尺寸不挤出标签；未知进度不显示假百分比、切回确定值停止循环；自定义 Track 不重复、数量显示与 ARIA 不矛盾。

检查实际页面和 Dashboard，使用真实操作改变值并观察动画过程；静态截图不能证明动画正确。只为自有的组合和材质覆盖规则补必要检查，不重测 Base UI 已拥有的数值归一化算法，不写断言源码字符串的测试。类型、lint、格式、构建和 registry 安装文件完整性各检查一次；发现问题后只重跑受影响部分。

## 圆形进度

`CircularProgress` 与横向部件一起从 `components/progress` 导出，安装 Progress 即可使用。Root 沿用 Base UI，圆弧比例读取 Indicator 的公开 render 属性中的百分比宽度，不复制范围归一化、格式化或 ARIA 逻辑。

尺寸 sm/default/lg 对应直径 40/64/96px、默认线宽 4/5/7px；thickness 单独设置线宽。默认品牌色，material 修改进度弧，trackMaterial 修改中性轨道。SVG mask 仅定义圆弧形状，实际表面继续通过 useMaterial 绘制，染色与材质参数不在组件中复制。两层均不启用跟随光或外部阴影。

圆弧从十二点方向顺时针绘制，value=null 时圆弧在旋转中交替拉长收短。数值变化过渡 stroke-dashoffset；系统减少动态效果时停止旋转与过渡。0 隐藏进度弧，不残留圆头，100 填满整圈。showValue 默认关闭，开启时显示 Base UI 格式化数值；trackColor 独立设置轨道颜色。children 可替换中心内容，也可使用与 ProgressValue 相同的格式化值/原始值回调，未知进度不虚构百分比。组件必须通过 aria-label 或可访问标签说明用途。

## 公共能力与示例组织

用法、受控值、不确定进度、尺寸、颜色、范围与数值格式、材质组合均在同一示例中配对展示横向和圆形。受控演示共用同一份值和操作；不按形状重复开章节。尺寸使用相同枚举，说明各形状的具体尺寸。只有圆环线宽与中心内容保留专属示例。

圆形 color 设置进度弧，trackColor 独立设置轨道，默认中性；与横向 Indicator.color / Track.color 对应。圆形 children 的函数形式透传 Base UI Value，与横向 ProgressValue 的格式化与回调规则一致。API 表只列一次公共属性，形状专属属性明确注明所属组件。

动效依据：microsoft/microsoft-ui-xaml 的 ProgressBar.xaml / ProgressBar.cpp，以及 AnimatedVisuals/ProgressRingIndeterminate.cpp（参考提交 f980ab26e378db4afe4264c4f00c5bf6cc11ec34）。在 CSS 中合并圆环的两段 trim 为单个 SVG mask 动画，保留本库的材质和圆头。

`speed` 是两种形状共用的不确定动画倍率，默认 1，默认周期 3 秒。CSS 在根元素依据倍率计算周期，所有子动画共享同一周期以保持相对时序；0.5 为 6 秒，2 为 1.5 秒。非正数与非有限数回退为 1。组件设置独立的倍率变量，嵌套时不意外继承父组件速度。确定值过渡不受 speed 影响，系统减少动态效果优先于 speed。
