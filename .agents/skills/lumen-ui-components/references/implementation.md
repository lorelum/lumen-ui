# 实现与交付入口

路径均相对 LumenUI 仓库根目录。路径迁移时按职责寻找替代，不依赖开发机器的绝对地址。

## 先查哪里

| 任务             | 优先入口                                                                              | 要确认什么                                        |
| ---------------- | ------------------------------------------------------------------------------------- | ------------------------------------------------- |
| 基础组件         | `packages/ui/src/components/`                                                         | 最近组件的结构、Primitive、公共类型               |
| 点式 API         | `packages/ui/src/components/dropdown.tsx`                                             | `Object.assign(Root, { ...parts })`；根组件可调用 |
| 控件材质         | `packages/theme/src/materials/control.ts`、`packages/theme/src/react/use-material.ts` | 配方、真实状态、属性合并                          |
| 染色与参数优先级 | `packages/theme/src/materials/resolve.ts`、`packages/theme/src/materials/types.ts`    | 自定义颜色、实例参数、亮暗覆盖                    |
| 公共浮层         | `packages/ui/src/components/shared/floating-material.ts`、`popup-surface.tsx`         | 复用完整材质轮廓与箭头，不再画第二套              |
| 包交付           | `packages/ui/src/index.ts`、`packages/ui/package.json`、`packages/ui/vite.config.ts`  | 根导出、子路径、构建入口及声明                    |
| shadcn           | `scripts/registry/items/components.ts`、`scripts/registry/build.ts`                   | 文件闭包、依赖与导入重写                          |
| 组件示例         | `apps/site/src/examples/`                                                             | 当前示例发现机制、真实源码                        |
| 参数             | `apps/site/src/features/documentation/model/props.ts`                                 | 名称、类型、默认值、部件独立参数                  |
| 文档导航         | `apps/site/content/docs/components/meta.json`、`apps/site/src/lib/source.ts`          | A–Z、图标、真实页面                               |

## API 与行为归属

参考最近组件时先识别与目标行为冲突的结构，不能直接复制模板。例如 Input 的固定高度外层与绝对定位内层不适合自适应 Textarea。依赖类型从所属 workspace 的实际解析入口查找，不假设根 node_modules 一定有同名包。

- 沿用 Base UI 的受控/非受控、禁用、只读、键盘、焦点和表单能力；不复制 open/value/checked 状态。共享行为有内核时不重写状态机。
- `size`、圆角、颜色只在有实际用途时开放。Checkbox 不因其他组件都有 size 就添加 size。
- 根组件提供合理默认组合，复杂场景通过点式部件或 slot 替换。不能传入自定义部件后仍追加一份默认内容。
- 视觉 size 与原生 input size 冲突时明确区分，例如 `htmlSize`。泛型 Select 等不能在包装后丢失值类型。
- Material 返回的事件和 data 属性也要接上。使用 `mergeProps` 等组合事件，不用最后一次 spread 悄悄覆盖行为。
- 函数形式 className/style 按 Primitive state 求值后合并；ref/render 指向实际行为元素。新增包裹层时明确 className/style 的归属。
- 表单错误使用 Field/Form 的实际状态。Label 指向真实输入；不用浏览器错误气泡替代文档中的内联错误展示。
- 独立 Hook 和 Props 类型不强塞到组件命名空间；旧平铺组件值不保留兼容。更名同时搜索包入口、子路径、registry、示例和消费端。

## 原子与 Pro

Pro 的职责与依赖以 roadmap 和本次授权为准。`packages/ui/src/pro/`、`@lorelum/lumen-ui/pro/...` 是规划的交付路径，实施时核对并补齐入口，不能假定已存在。单组件内部出现独立职责才建立子目录。

AI Pro 通过数据和回调接入：宿主管消息持久化、模型请求、上传、授权、计费与工具执行；组件组织草稿、展开和滚动。核心不强制依赖某个 AI SDK、Router 或 Next.js。成熟 Markdown、编辑器、虚拟化等能力到实际需要时选内核，不提前搭平台。

流式更新保留消息标识、已展开内容和用户滚动位置；运行、取消、错误与成功依据真实事件。Reasoning 展示服务端提供的过程说明或公开摘要，不编造思考过程。确认 UI 的回调不等于服务端授权或执行完成。

## 两种安装方式必须一致

包导入与 shadcn 单组件安装交付同一套实现和主题。新增依赖记录真实 runtime/registry 依赖，避免 workspace alias 泄漏；不要手抄材质或把 React 打进包。改交付结构时检查实际产物，常规文案修改不必重新打包安装。
