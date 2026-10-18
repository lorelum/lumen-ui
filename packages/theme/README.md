# @lorelum/theme

Lum UI 的主题唯一源，提供语义变量、Tailwind v4 映射及唯一预设 **Linen**（`linen`）。CSS 从 `@lorelum/theme/styles.css` 引入；`themePresets`、`defaultThemePreset` 与 `ThemePreset` 从包根导入。

## 样式依据

参考页面：[Beside 首页](https://www.beside.com/)。以下是对页面渲染与样式的提炼，目的是形成适用于工具界面的共同语言。

| 参考页的具体做法                                                          | Linen 的对应处理                                                             |
| ------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| 白色底、`#1e1d1c` 正文、`#817a72` 次要文字，浅暖灰 `#f7f6f3` 形成局部层次 | 保留白底和墨色动作；根据 Lorelum 品牌方向，将分区调整为接近中性的灰绿        |
| Inter 正文字体；首页主标题为常规字重、48px、约 -0.03em 字距               | 保持轻字重和紧凑标题字距，Dashboard 标题缩至 36px；中文使用系统字体          |
| 导航、主按钮和分段控件采用胶囊形；内容面板使用较大的柔和圆角              | Button、Input、Select、Badge、Tabs 使用胶囊形；Card 与 Dialog 默认 24px 圆角 |
| 大量内容靠留白与细分隔线组织；浮起的白色面板配细边与很轻的阴影            | 数据统计合成一个灰绿区域，项目表格去除外框，弹层保留独立的浮起层次           |
| 颜色集中在少量图形和内容插图，主操作没有强烈品牌色                        | 图表与进度使用绿色；成功、待评审和错误保持各自的语义                         |

参考的是黑白关系、控件形态和排版关系，色相按 Lorelum 的绿色方向调整。营销首页的巨大留白与装饰图形不直接搬入 Dashboard；数据表格保持可阅读的密度。暗色是按这套规则补充的配套设计，不声称来自参考网站。

## 绿色的职责

Lorelum 旧资产的 `design/tokens.css` 将品牌绿定义为 `#35b88f`。Linen 参考该色相，不直接复制旧资产的完整配色和控件设计。

| 位置                   | 颜色与用途                                             |
| ---------------------- | ------------------------------------------------------ |
| 页面与内容面板         | 保持白色；正文与默认主按钮保持墨色                     |
| 统计区、待办和次级表面 | 使用 `#f4f7f4`，让中性灰略带绿相，而不是大面积品牌绿底 |
| 当前导航与选中项       | 浅绿背景配深绿文字，集中表达当前位置与选择             |
| 图表和进度             | 主曲线用低饱和绿；进度使用品牌绿 `#35b88f`             |
| 链接与键盘焦点         | 链接使用更深的 `--brand-ink`，焦点使用绿色描边         |
| 反馈状态               | 成功有独立语义，警告保持琥珀色，错误保持红色           |

`--primary` 表达主要操作的墨色外观，`--brand` 表达品牌绿，二者职责独立。`--brand-ink` 用于文字，亮色模式比品牌原色更深，暗色模式相应提亮。绿色只出现在需要识别、交互或数据强调的位置。

## 使用

```tsx
<section className="lorelum-ui" data-preset="linen">亮色 Linen</section>
<section className="lorelum-ui dark" data-preset="linen">暗色 Linen</section>
```

未设置 `data-preset` 时使用 Linen。亮暗模式不是两个预设。作用域根与弹层容器应放在同一主题树内。主题不管理 React 状态、偏好持久化或业务行为，也不导入全局 preflight。

`src/theme.css` 是 CSS 入口，`src/foundation.css` 维护语义映射，`src/presets/linen.css` 维护亮暗值。颜色、基础圆角和面板、弹层、控件阴影都从这里提供；组件不判断预设名。构建按原文合并 CSS，保留 Tailwind 的指令；UI 包复制此产物与元数据，独立组件包无需再安装主题包。

字体栈优先 Inter Variable / Inter，并为中文保留系统字体。主题不附带字体下载；example 使用 `@fontsource-variable/inter` 自托管，字体采用 OFL-1.1 许可。

## 外观参数

`appearanceStyle(settings)` 将 preset、mode、color 和 radius 转成作用域根上的 CSS 变量。`defaultAppearance` 是默认参数；`colorSchemes` 提供品牌绿、森林绿、中性灰三种颜色方案，`radiusOptions` 提供 8、16、24 三档。默认品牌绿直接继承 Linen CSS，不在 JavaScript 中维护第二份默认色值。

这些是 Linen 内的参数，不是新的预设。默认 16px 保留胶囊控件，其他档位通过 `--control-radius` 调整控件圆角，同时调整面板基础半径。模式仍由主题根上的 dark 类决定。偏好持久化与 iframe 通信由应用负责。
