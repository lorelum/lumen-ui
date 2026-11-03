# Cascader 交互与表面

Cascader 用于从分类层级选择一条路径。输入区是一块完整的 Input 表面，箭头和清除入口放在尾部；展开后是一块菜单面板，各列共享表面、紧凑内边距和结构分隔。菜单项复用 Dropdown 的公共配方，不能把一列画成一组独立按钮。

原来的 `Cascader` 将输入、展开和清除排成三个表面，直接使用 Popup 的内容卡片间距，列内又独立定义 Toggle 外观；浏览高亮因此像按钮选中，动态列也没有连续过渡。改造保留 Input 的 Field 接入、Popup 的定位/焦点/开关动画和 ScrollArea 的滚动，ToggleGroup 只承担每列的方向键、首尾跳转与禁用项导航。

```tsx
<Cascader label="知识分类" options={options} searchable value={value} onValueChange={setValue} />
```

## 浏览、提交和供数

`value/defaultValue` 只保存提交路径，`open/defaultOpen` 控制面板。浏览路径是组件内短暂状态，打开时回到已选路径。默认点击分支只展开、点击叶级提交并关闭；`changeOnSelect` 允许点击分支即提交但继续浏览。`expandTrigger="hover"` 只让鼠标经过分支时展开，不因悬停提交。左右键跨列，上下与 Home/End 由 ToggleGroup 处理，Enter/Space 激活当前项，Escape 交给 Popup 关闭并返回输入。

`cascader/path.ts` 统一解析完整路径、判断叶级与生成搜索结果。标识只在同级唯一；不同父级可复用。只有已解析且符合选择策略的路径写入隐藏表单字段，必填错误沿 Field/Form 内联显示。输入 ref/render、原生事件和无障碍属性仍由 `inputProps` 对应真实 input；根 ref 对应 div。清除返回空数组，禁用不提交，只读保留值但不展开。

`searchable` 在面板中显示搜索输入，匹配已加载数据的完整标签路径；结果显示路径，选中一次提交完整路径。不会把未加载节点当成叶级，也不会把本地过滤伪装成远程搜索。默认只返回叶级，`changeOnSelect` 同时包含中间级。

懒加载由应用管理：节点用 `isLeaf: false` 声明待展开分支，`onExpand(path, options)` 通知应用加载，`option.loading` 显示当前分支的加载行，应用更新 `options` 后原位置显示子项。组件不请求、缓存或重试业务接口；失败时应用保留分支、恢复 loading 并说明原因，再次点击可以重试。根级异步加载用 `loading`。这条边界允许调用方按自己的接口管理竞态，组件无需另一套请求生命周期。

## 代码归属与视觉

根文件组织 Field、单一输入表面和 Popup；路径规则留在 `path.ts`；`cascader.module.css` 只拥有动态列的宽度、进入动画和紧凑布局。共享 `menu-item.ts` 集中 Dropdown 与 Cascader 的菜单行配方，Dropdown 本身不改默认外观。Popup 的公共默认不变，Cascader 在自身 Content 上明确设置菜单布局。浮层容器关闭跟随光，焦点继续走 Input 的 MaterialFocus。

每列固定 11rem，列数改变时面板宽度沿公共控件时序连续变化，新列淡入并向内移动。展开期间已有列保持原位，不把新列超出动画起始宽度的部分当作真实溢出；宽度过渡完成后，仅在视口确实装不下全部列时横向滚动以露出下级。减少动态效果或过渡时长为零时直接按最终布局判断。列内独立纵向滚动，不滚动页面。输入尺寸与 Glass/Flat 通过 inputProps，弹层材质和位置通过 popupProps；不在示例加选择器掩盖组件外观。

旧版三个并列控件和私有菜单行样式直接删除；已有调用方保留路径、表单和外观接线，同步增加搜索、任意级选择与异步加载示例。不引入 Tree、第二个浮层或外部依赖。

## 验证

路径测试覆盖同值不同父级、无效路径、待加载分支和搜索策略；类型检查覆盖组件与真实示例。真实文档页检查默认菜单密度、分隔、hover/选中、动态列、搜索、清除、懒加载、方向键与 Escape、表单必填和提交值，并在亮暗主题确认。浏览器结果单独记录，静态检查不能替代动画与视觉确认。
