# 材质配方

## 表面先分工，再选配方

| 表面                       | 默认选择                                       | 阴影与交互                          | 实现入口                  |
| -------------------------- | ---------------------------------------------- | ----------------------------------- | ------------------------- |
| Glass 输入/选择触发器      | `controlMaterial("glass")`，中性控件填充       | sm，启用跟随光，真实错误/焦点       | Input、Select.Trigger     |
| Flat 控件                  | `controlMaterial("flat")`                      | none，无模糊/边缘反光，保留对应焦点 | Input、Button             |
| 强调操作                   | `controlMaterial("solid", color, theme, mode)` | 按组件契约；Button 有按住反馈       | Button                    |
| 大面积数据表面             | 中性 Panel；显式 color 用 subtle 淡染          | sm/md，关闭跟随光                   | Table、Card               |
| 菜单/提示等浮层            | `floatingMaterial` 与 `floatingSurfaceOptions` | 共享 md/control，关闭容器光         | Popup、Tooltip            |
| 轨道与选中块               | 各自独立选配方，不叠父层暗底兜底               | 按组件预设分别决定                  | Tabs 的 presets/indicator |
| Label、Header、Description | 无独立材质                                     | 无新增阴影与跟随光                  | Field、Card 子部件        |

不同组件可以有不同完整预设，不能把所有东西变成一种玻璃。差异应来自上述表面用途与共享配方，不来自页面背景特判。

成功显示的图片内容不铺材质；替代图片区域的加载／失败占位是真实表面，默认复用中性 Panel、control 表面与 sm 阴影，自定义占位内容共享同一材质壳，成功后移除。文件图标底座等装饰分组可使用共享语义背景，不自动叠加玻璃。已有内容只需增加打开行为时，使用对应行为 Primitive 保留键盘与焦点，不借用完整 Button 再用 className 盖掉它的材质；真正独立的操作按钮继续复用 Button。

## 材质名不等于组件 variant

六个内置预设由 `materials/presets.ts` 维护：clear 通透、balanced 标准雾面、tinted 品牌强调、danger 危险强调、panel 较厚的信息面板、smoked 深色烟感。不要在组件里复制它们的数值，也不要为新组件创建一份“几乎相同”的私有预设。

例如 Button 的 glass 映射 balanced，solid 映射强调材质，flat 则是共享控件配方去掉模糊与反光后的表面；flat 不是第七个材质名。面板使用 panel 也不代表默认接受 panel 预设的灰色填充，默认语义染色仍由表面用途决定。

只维护具名主题 Linen，亮暗是同一主题的模式。组件使用 `useLumenTheme`/`useMaterial`，不在内部创建 Provider、读取预览模式或判断主题名称。自定义主题的公共覆盖与 light/dark 覆盖按同一机制解析；后续增加主题不应修改组件代码。

## 先筛选适合的材质再展示

`MaterialInput` 是扩展能力，不是每个组件的推荐材质清单。文档应展示该用途下完成适配的选择；减少文档选例不等于收窄类型或删除高级覆盖能力。

| 用途                                | 合理的展示起点                                             | 不应机械加入                                                 |
| ----------------------------------- | ---------------------------------------------------------- | ------------------------------------------------------------ |
| Textarea 等连续文本输入             | Balanced、Clear；检查正文、placeholder、只读与焦点的可读性 | Tinted/Danger 的大面积实色强调表面；不能仅因为颜色醒目就推荐 |
| Card 等内容容器                     | Panel、Balanced、Smoked、Clear，按内容密度取舍             | 把强调按钮配方铺成信息背景                                   |
| Dropdown 等浮层                     | Panel、Smoked 等适合承载操作文字的表面                     | 为展示全部预设，把菜单做成强色块或难读的透明层               |
| 强调操作按钮                        | 按行为与 variant 选择包括 Tinted/Danger 在内的配方         | 把按钮的适用范围推广给输入框和面板                           |
| Skeleton/Spinner 等无独立容器的反馈 | 展示自身颜色/动画能力                                      | 为统一章节而强加材质区                                       |

这是选例依据，不是永久白名单。新增材质示例必须有该组件上的实际用途，并确认正文、次要文字、placeholder、图标、错误和焦点等适用状态能辨认；不能只看一个空白外壳。无法说明为什么适合就不把它当作推荐示例，不需要为证明“支持”去覆盖整套配色。

尤其注意：`tint` 是染色参数，`tinted` 是不透明强调材质。二者不能混称；删掉不适合的 Tinted 示例，并不意味着禁止输入组件使用合理的自定义 tint。不要为了保留不合适的示例去改共享预设、硬编码亮色文字或读取底图特判。

## 控件配方的两条分支

库内普通组件表面使用 `shared/use-surface-material.ts` 的 `useSurfaceMaterial`，固定去除暗色渐变的绘制策略。它不选配方或重写染色。`useMaterial` 保留给公共自定义材质、轨道和运动层；不要为普通表面另写一套接线。

```tsx
const { theme, mode } = useLumenTheme();
const selectedMaterial = material ?? controlMaterial(variant, color, theme, mode);
const surface = useSurfaceMaterial(selectedMaterial, {
  color: material ? color : undefined,
  shadow: variant === "flat" ? "none" : "sm",
  interactive: !state.disabled,
});
```

这里 `variant` 必须是 controlMaterial 支持的表面类型，不能把其他组件任意命名的预设传入。

- **未传 material**：controlMaterial 已负责表面、文字和边缘的配色；不要再塞入另一套默认 tint。
- **传入 material**：跳过默认控件配方，交给共享解析器组合 color；用户对象中的 tint、foreground 等优先。材质明确替换后，不残留旧 variant 的背景滤镜。
- disabled 来自 Primitive 的实际 state，不能只看外层 props，否则 Group/Field 禁用下仍可能发光。

完整可检查的代码在 `assets/control-surface.tsx`。该范例演示接线，使用基础 focus-visible 轮廓；输入类的 MaterialFocus 接法见下面，不要同时保留两圈焦点。

## 为什么面板染色容易失效

以下写法看起来正确，但 `color="primary"` 会被阻挡：

```tsx
useMaterial({ preset: "panel", tint: "var(--card)" }, { color });
```

因为对象里的 tint 被解析器视作显式覆盖。默认填充必须与用户覆盖分清：

```tsx
const selectedMaterial =
  material ?? (variant === "plain" ? undefined : color === "default" ? neutralPanel : "panel");
const surface = useSurfaceMaterial(selectedMaterial, {
  color,
  colorTone: "subtle",
  shadow: selectedMaterial ? "sm" : "none",
  interactive: false,
});
```

`neutralPanel` 才带默认 `var(--card)`；显式 color 时传预设名，让共享解析器派生接近白/黑的低色度填充。实例传来的 material.tint 仍然赢。plain 不因传 color 凭空增加表面；显式 material 可以覆盖 plain。完整例子在 `assets/data-surface.tsx`。

## 参数的优先级与最终效果

解析入口为 `packages/theme/src/materials/resolve.ts`，公共类型在 `types.ts`，不是每个组件自行解析颜色：

1. 预设基础参数与其暗色值。
2. 主题材质的公共覆盖与对应 light/dark 覆盖。
3. 实例 material 对象参数。
4. color 经共享解析器选择染色来源；实例 tint 仍优先。foreground 单独控制，不等同于 tint。

`color="default"` 表示不额外指定染色；不是强制将用户选的材质重新改白。`colorTone="subtle"` 使用主题 `--surface-tint-lightness` / `--surface-tint-chroma`；不能在组件里为每个颜色写一套透明度。

材质对象中的数值 shadow 与 Hook 的阴影档位是不同入口：省略档位时沿用材质数值；明确 `sm/md/lg/none` 时遵循共享阴影样式。Flat 控件选择 none；别把数值参数再次转成局部 box-shadow。

对同一组件至少能解释以下结果，涉及本次改动时实际观察：

| 输入                                 | 应得到什么                                                   |
| ------------------------------------ | ------------------------------------------------------------ |
| 无 material，默认 color              | 默认表面：亮色染白、暗色对应中性色，不偷偷品牌染色           |
| color 为 CSS 变量                    | 与语义色共用染色机制，不能仅文字变化                         |
| material 为预设名                    | 使用该预设，不再被默认控件 tint 盖住                         |
| material 对象显式 tint，同时传 color | tint 保留，不能被默认值或 color 抹掉                         |
| color 为 default，material 为 tinted | 保留 tinted 的材质配色                                       |
| transmission 为 100                  | 不靠添加填充/blur 染色；边缘可用 edgeTint / edgeTintStrength |

透明度完全透出时，视觉上的颜色只能来自仍在绘制的边缘等部分；不要承诺“全透明填充仍有整面实色”。

## 染白为何不只是写一个白色

自查先列出页面里的真实表面，再追踪对应 DOM。只搜索 `useMaterial` 或 `useSurfaceMaterial` 会遗漏尚未接入材质、直接使用不透明底色的组件。Sidebar 和独立 PageHeader 默认使用共享中性 Panel；内部 Header、Content、导航行不重复绘制。AppShell 保持布局用途，已在面板内的 PageHeader 使用 plain。背景装饰需要位于这些表面的共同底层，单独放在 Main 内不能供侧栏或页头透出。

控件使用 `--surface-control`，面板使用 `--card`，浮层使用 `--popover`；这些变量在亮色来自共享白色表面，暗色由主题映射。库内 `useSurfaceMaterial` 固定 `surface: "control"`，去掉让白色发灰的暗渐变，同时保留玻璃透射、边缘与阴影。

不允许：硬编码白/黑、增加不透明背景覆盖材质、读取 Preview 的彩色底图切换参数、在暗色随手改 opacity。白、黑、彩色底图只改变透出的内容，theme mode 由用户主题决定。

品牌来源、色阶和亮暗语义在 `presets/palette.css`、`presets/linen.css`；组件不复制蓝色 hex、不恢复旧绿色默认。`variables.default` 同时用于亮暗，light/dark 只覆盖差异。

## 材质真正挂到哪里

- 必须把 `useMaterial` 返回的 data 属性、className、style 和事件都交给真实表面。
- 函数形式 className/style 在 Primitive state 上求值，再与材质合并；事件使用 mergeProps，ref/render 不丢。
- input 等原生输入用外层表面，输入仍覆盖可点击区域，内部透明；禁用透明度只应用一次。
- 表面需要正确圆角、定位和层叠。不要让祖先 overflow-hidden 裁掉焦点、阴影或弹层；需要裁图时只裁内容层。
- Tailwind 负责普通布局和状态；复杂光学效果由 theme 共享 CSS 负责。局部复杂 CSS 优先 Module；不要为了“没写 class”把简单样式移到 Module。

## 阴影、边缘和分隔

外部阴影走 `--shadow-sm/md/lg`，不在材质元素叠 Tailwind shadow 盖住边缘；亮暗几何与透明度统一，由主题切换亮黑暗白，克制且发散。

玻璃边缘沿轮廓改变强度与宽度，上缘较强，下缘较弱；柔化使用 edgeSoftness，背景模糊使用 blur。不能用固定宽度纯色 border 模仿，更不能每个组件各画一圈。箭头和弹层共用闭合轮廓。

结构分隔使用 Separator/共享 `--separator` 与 `--separator-opacity`，不拿一条实心 border-border 切开玻璃。普通菜单项高亮用 `--accent` 的低强度前景叠加、文字继承面板前景，避免悬停项突然比亮色面板更白或在暗色发灰。

## 焦点与跟随光不是一回事

**跟随光**表达指针接触。复用 `use-material-interaction.ts`：固定像素半径、圆形、宽范围、低峰值，没有明显亮核；坐标与指针对齐，不随组件宽度拉伸。嵌套的两个启用表面都响应，进入子按钮不能熄灭父层。

Button/Input/Select 触发器保留；大面板、菜单容器通常关闭。关闭的是 `interactive`，不是材质所有反光。触摸移动保持反馈，不用滚动事件清空，也不阻止正常页面滚动。

**焦点**表示键盘或输入的操作位置。先用 `useControlFocus` 按 [控件焦点机制](../../../../docs/development/控件焦点机制.md) 选择 input/select/button 策略；MaterialFocus 放在真实表面内，由 Hook 的 active 驱动：

```tsx
<span
  data-material-focus=""
  data-invalid={invalid ? "" : undefined}
  className="relative rounded-lg data-invalid:[--focus-color:var(--destructive)]"
>
  <MaterialFocus active={focus.active} glow={variant !== "flat"} />
  {control}
</span>
```

这是焦点层示意；表面本身还需通过 mergeProps 合并完整 surface props 和 focus.focusProps。焦点直接增强已有轮廓，不另叠第二圈 ring；Button 的基础 ring 也由同一 data-focus-visible 控制。保留强制颜色模式与 focusEffect 关闭时的基础可见焦点。错误只换颜色，不改变轮廓粗细。Select 用 open/键盘焦点保持反馈，Combobox 则显示实际编辑焦点，不能强行 blur。

Button 按住的整面高亮是独立组件行为，不推广成所有材质点击后发亮。动画不采用停顿后再变化；减少动态效果下仍保留能辨别状态的静态反馈。
