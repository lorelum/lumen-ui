# ColorPicker 交互与布局

ColorPicker 提供内嵌选色面板，默认组合颜色平面、预览、色相、格式选择和精确输入。`<ColorPicker defaultValue="#7259e8" alpha />` 即可使用；开启 `alpha` 后增加透明度轨道和百分比输入。面板默认宽 320px，受父容器最大宽度约束；平面、滑条和输入共用内容边界，输入行统一为 36px，标签放在控件下方，避免文本长度改变控件的垂直对齐。

## 部件与复用

`variant="default"` 提供独立面板；`variant="plain"` 只保留选色部件的网格，不绘制默认材质、阴影，不添加固定宽度、圆角和内边距。嵌入 Popup 时，使用普通 `Popup.Content` 包含 Plain ColorPicker，完整外壳归 Popup；不在示例覆盖 Popup 的宽度／padding，不叠第二层 Clear 面板，也不依赖两套材质 props 的合并顺序。颜色受控状态仍在 Popup 外，关闭仅卸载编辑部件，不重置颜色。

根继续通过 React Stately 的 `useColorPickerState` 持有合法颜色。`Area` 通过 React Aria/Stately 管理二维坐标和键盘；`Sliders` 组合已有 Slider，只替换真实颜色轨道，保留拖动、键盘和共享滑块材质；`Fields` 组合 Select、Input 和 NumberInput。HEX 使用完整颜色文本，RGB/HSL 显示三个数值通道，透明度独立显示百分比。`format/defaultFormat/onFormatChange` 只改变表示和输出格式，不改变颜色，也不触发颜色变化回调。输入仍接受内核支持的完整 HEX、RGB 和 HSL 文本，不重写颜色数学。

`Swatch` 显示当前颜色，也可显式传 `value` 放在弹层触发器中；`Presets` 接收调用方的颜色列表，复用 Toggle.Group 和 Toggle 的键盘、按下语义；不维护最近颜色或业务调色板。`EyeDropper` 组合 Button，仅在浏览器提供原生能力时可用，取消不改变颜色，不支持时给出明确提示。Popup 仍由调用方组合，展开、定位和焦点归 Popup，颜色值保存在弹层外。公开组合例如：

```tsx
<ColorPicker defaultValue="#7259e8" alpha>
  <ColorPicker.Area />
  <ColorPicker.Sliders />
  <ColorPicker.Fields />
  <ColorPicker.Presets colors={["#7259e8", "#19a974", "#f3a33c"]} />
  <ColorPicker.EyeDropper />
</ColorPicker>
```

## 状态与表面

字符串受控值无法携带灰色／黑色中仍有编辑意义的色相。根只保留最近一次交互的原生 Color 表示和实际发出的字符串；外部 value 回传同一输出颜色时，把同一 Color 对象交给 Stately，保留色相和饱和度。比较先由内核解析实际输出，再按 RGBA 比较，既识别 HEX 的量化回传，也不会吞掉外部更精确的 alpha 修改。外部值不同则立即以外部值为准，父组件拒绝修改也不会被内部草稿覆盖。这个表示缓存不拥有第二份业务颜色，解析、转换与合法颜色状态继续来自 Stately。

`onValueChange` 返回连续合法变化；`onValueChangeEnd` 在平面/滑块释放、数字提交、文本 Enter/失焦、预设点击和吸管确认时返回最终值。关闭 alpha 后，绘制、隐藏表单字段和所有回调统一归一为不透明颜色。文本草稿与合法颜色分开，编辑中的不完整文本保留；提交时非法草稿显示错误，Escape 恢复有效值。disabled 禁止全部操作，readOnly 保留文本选择复制，其他改色控件停止修改；隐藏字段提交最近有效颜色。

颜色平面、渐变、色块不叠加玻璃；透明度用主题中性棋盘显示。根表面复用 Panel，输入与选择沿用公共 Glass/Flat 配方。滑块复用 MotionMaterialLayers 与公共按住时序，位置与材质同步变化，松手立即恢复，不放大轨道或文字。新增部件按责任拆到 fields、presets、eye-dropper，删除 controls 中重复的输入布局职责；registry 同时包含所有本地部件和已有控件依赖，不新增第三方库。

## 文档与验收

最小用法展示默认面板；透明度例展示透明颜色和百分比；受控例展示颜色变化与结束事件；格式例展示 HEX/RGB/HSL 精确编辑；预设、吸管和 Popup 分别展示对应用途；组合例展示平面、字段和材质的公开组合。各部件参数单列，原生 name、ref、disabled、readOnly、输入事件和可访问名称明确。真实预览核对默认及浅暗模式的平面、滑条、输入和色块对齐，实际操作平面、色相、透明度、输入中间态、格式切换和预设，打开关闭 Popup；类型、lint、构建与 registry/Markdown 闭包独立验证。后续调整通道展示只影响 Fields；更换业务预设列表只由调用方提供，根颜色和二维交互保持单一内核。
