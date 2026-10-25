# Dialog 对话框

## 本次交付

在现有 Base UI Dialog 上完成 LumenUI 的表面、布局和文档。服务于查看详情、编辑少量字段、在任务中打开次级内容三种用途。保留现有具名组合 API，不为此次样式工作迁移所有调用方式。

- 默认 Panel，填充使用 `--popover`，文字使用 `--popover-foreground`；公共 `lg` 阴影，关闭鼠标跟随光。Header、Body、Footer 不重复绘制表面，Footer 去除默认灰底和分割线。
- `DialogContent.size` 为 `sm | default | lg`，最大宽度分别为 24、28、42rem；始终给视口边缘留出空间。
- `scrollBehavior="inside"` 为默认：限制弹窗高度，使用 `DialogBody` 时正文滚动而 Header/Footer 保持可见。未使用 Body 的简单组合仍可整体内部滚动。`outside` 允许完整对话框沿弹层视口滚动，不滚动背景页面。
- 默认中性颜色，`color` 通过 `useMaterial` 染色。显式 `material.tint` 优先。材质切换不改变布局、交互或动画。
- 保留受控/非受控开关、Escape、外部点击关闭、焦点管理、嵌套、render、ref、函数 className/style。直接透传 Base UI 的 `disablePointerDismissal`、`initialFocus`、`finalFocus`、`onOpenChange` 及取消事件，不新增同义属性。
- 打开和关闭使用相同的轻微缩放与透明度过渡；减少动态效果时取消动画。关闭按钮可隐藏，但示例必须留有明确的关闭操作。

不新增拖拽、调整大小、Drawer 手势、确认弹窗服务或业务保存状态。危险操作的专用确认语义属于 AlertDialog，不混入普通 Dialog。

## 现状与实现

现有 `packages/ui/src/components/dialog.tsx` 使用固定定位 Popup，缺少高度限制；Footer 额外绘制灰底和边框。`apps/site/src/examples/dialog.tsx` 直接编辑已保存状态，取消也会留下修改。文档缺少安装、尺寸、长内容与焦点示例。

新的打开流程仍由 `DialogPrimitive.Root` 管理状态。Trigger 打开后，`DialogPortal` 选择显式 container 或最近 LumenProvider 的容器，使用 contents 避免门户包装层参与宿主的 flex/grid 布局；Backdrop 使用 forceRender 为每个模态层提供遮罩，Base UI Viewport 负责视口布局与外部滚动，Popup 负责唯一的玻璃表面。关闭后的焦点返回和卸载交给 Base UI，不增加计时器或镜像状态。

| 文件                                              | 职责                                                                                                                          |
| ------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `packages/ui/src/components/dialog.tsx`           | 导出 Root、Trigger、Content、Header、Body、Footer、Title、Description、Close、Portal、Overlay；组合 Primitive、共享材质和布局 |
| `packages/ui/src/components/dialog/appearance.ts` | 尺寸映射与默认材质选择，不维护状态、不复制混色公式                                                                            |
| `apps/site/src/examples/dialog/`                  | 每种能力一个真实示例，业务草稿与提交状态只在这里维护                                                                          |
| `apps/site/content/docs/components/dialog.mdx`    | 安装、用法、示例、参数；Markdown 与预览复用源码                                                                               |
| `scripts/registry/items/components.ts`            | 注册 dialog，包含内部外观文件与 Button 依赖                                                                                   |

关键新增属性：

```ts
type DialogSize = "sm" | "default" | "lg";
type DialogScrollBehavior = "inside" | "outside";
// Content 同时保留 DialogPrimitive.Popup.Props。
// material?: MaterialInput; color?: MaterialColor;
// size?: DialogSize; scrollBehavior?: DialogScrollBehavior;
```

调用结构为 `Dialog > DialogTrigger + DialogContent`；Content 内使用 Header（Title/Description）、Body、Footer。普通使用者不用重复写 Portal 或 Provider。Body 是布局部件，不自动创建表单；表单可以用 Popup 的 `render={<form />}` 承载提交行为。尺寸和表面分离：改尺寸只改映射，改品牌色走共享主题，改关闭策略由调用者使用 Base UI 事件处理。

## 文档与验收

示例按用途划分：最小用法、三种尺寸、受控编辑、两种滚动方式、关闭按钮显隐、关闭规则、指定初始焦点、嵌套、材质与颜色。按钮文案按展示属性或实际操作命名，不使用跳转、不模拟无意义业务。编辑示例取消丢弃草稿，保存才更新展示值。

实际检查：打开/关闭动画；外部点击与 Esc；关闭后焦点返回；长正文可读到底且操作按钮可达；嵌套只关闭上层；亮暗模式继承；在白色和彩色背景观察同一套参数。使用现有开发服务，不反复创建可见标签。静态检查包括类型、lint、格式、构建及 registry 文件依赖；不编写只断言 Tailwind 字符串的测试。

参考：[Base UI Dialog](https://base-ui.com/react/components/dialog)。以仓库安装版本的类型和实际行为为实现依据。
