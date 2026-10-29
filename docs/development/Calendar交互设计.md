# Calendar 交互与表面

Calendar 直接承接 DayPicker 的单日、区间、月份、locale、timeZone 和键盘焦点。未来 DatePicker 组合这个入口，不另建日期网格或第二份选择状态。调用方继续使用 `<Calendar mode="single" />`，或用 `selected` / `onSelect` 控制日期；月份控制仍使用 `month` / `onMonthChange`。

## 布局与状态

默认月份宽 280px，每周七列、每格 40px，日期表面为 38px。标题、月份年份选择器和导航按钮共用 36px 高的标题行；周数模式只增加一列宽度，多月份保持各自独立网格，空间不足时换行。

面板沿用中性 Panel、control 表面与 sm 阴影。主月份的单日和区间端点沿用共享 Solid primary，区间条使用 `controlMaterial("flat", "primary")` 的填充和文字色，在端点中心与相邻日期格连接；没有独立阴影或模糊。今天是日期下方的小点，和选中状态可同时存在。相邻月份弱化文字，已选格改用同一 primary 的共享 Flat 配方：保留日期与选择的关联，同时让主月份端点优先，避免双月份出现两处同强度端点。不改变 outside 日期的值、可选行为或显示配置；禁选不建立按住会话。

普通日期只用轻量 hover / 按住背景，文字不缩放。选中端点使用 `MotionMaterialLayers` 与 `usePressMotion`，按住时表面局部展开、切换共享 Clear 活动配方，松手立即恢复。仅端点挂这组表面，避免整个网格常驻多层材质。键盘焦点使用同一表面轮廓；普通日期使用一条内收轮廓，不叠双圈。

## 导航与扩展

`captionLayout="dropdown"` 的月份和年份由共享 Select 显示，选项、边界、标签和值来自 DayPicker 的 Dropdown 扩展点。隐藏的原生 select 保留内核的 onChange，Select 选择时更新该元素并派发原生 change；Calendar 不自行计算月份偏移、年份范围或复制月份状态。共享 Select 继续拥有弹层、键盘选择和焦点返回。自定义 `components.Dropdown` 仍能替换这个默认实现。

具体组合为 `Select.Trigger`、`Select.Value`、`Select.Content` 和 `Select.Item`，前后导航直接使用 Button 的 Flat / Default / Icon Small。月份年份是值选择，因此使用 Select；Dropdown 继续用于操作菜单。日期格需要 DayPicker 的焦点和日期事件，保留其 DayButton，仅组合公共材质和按住反馈，不为模仿其他控件重写一套弹层或日期按钮内核。

翻月启用 DayPicker 的 `animate`，使用其 entering / exiting 阶段切换日期网格，方向遵守 RTL；标题轻微淡入淡出，周标题留在原位。时序读取公共 `--control-motion-duration/easing`，不添加计时器或新的动画控制器。DayPicker 在键盘日期焦点存在时跳过翻月动画，保持真实焦点；减少动态效果时关闭位移，并以极短淡出完成内核 animationend 清理。`animate={false}` 可完全关闭翻月过渡。`fixedWeeks` 默认开启，仍允许调用方关闭。

根入口保留原有类型与 components / classNames / styles 扩展；只补回 DayPicker 的 animate 属性。局部布局和翻月样式放在 `calendar/calendar.module.css`，共享颜色、材质、阴影和运动配方仍归 theme。shadcn 安装同时包含 Select、Button、共享 motion 与局部 CSS，不新增第三方依赖。

## 文档与验证

最小用法展示默认单日网格；受控例展示值和取消选择；区间例展示双月份与真实范围；禁选例展示工作日边界；导航例展示月份、年份与浏览边界；locale 例保留周数与周起点；材质例只替换面板。参数交代 animate、fixedWeeks 与扩展接口，示例不使用 className 修补默认外观。

真实预览检查浅暗主题、单日、区间首尾与中段、月份年份跳转、方向键选择与跨月，以及翻月和按住反馈。类型与构建检查安装闭包及文档源码导出；结构审查确认日期、范围与焦点仍归 DayPicker。
