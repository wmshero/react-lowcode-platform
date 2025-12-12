# React 低代码平台（示例）

这是一个用于演示与开发的 React 低代码编辑器样例项目。项目以模块化方式组织，包含画布渲染、组件库、属性面板、状态管理与基础插件/扩展点。

以下 README 给出项目简介、亮点、架构概览、运行方法与扩展建议，便于你快速上手与二次开发。

## 主要亮点

- 轻量状态管理：使用 `zustand` 实现的 `useLowcodeStore`，包含页面模型、选中状态与历史（undo/redo）。
- 可视化画布：画布使用 React 渲染，支持选择高亮、拖拽排序（基于 `@dnd-kit`）及两列网格展示样例组件。
- 组件库与元信息：组件实现与 `meta`（props schema）分离，支持在运行时注册新组件。
- 属性面板：右侧属性面板根据组件 `meta.propsSchema` 自动渲染控件，支持文本、数字、下拉与可视化 `options` 编辑器。
- 可扩展：提供组件注册接口、插件目录与清晰的 types，用于扩展组件、属性控件或画布行为。

## 项目结构（简要）

- `src/lowcode/`
	- `app/`：应用级 Provider 与启动时样例注入（`AppProvider`）。
	- `AppCanvas.tsx`：画布渲染入口，支持拖拽、选中与网格布局。
	- `components/`：组件实现与 `meta`（`ui/` 下为基础组件，`registry.ts` 负责注册）。
	- `panels/PropertyPanel/`：属性面板与控件（`TextControl`、`NumberControl`、`OptionsEditor` 等）。
	- `store/`：基于 `zustand` 的全局 store，包含 undo/redo、选中、更新 props、移动组件等操作。
	- `types/`：公共类型定义（`ComponentSchema`、`PageSchema`、`ComponentMeta`）。
	- `examples/`：示例页面 JSON（`samplePage.json`）。

完整目录可参见 `src/lowcode` 下的文件列表。

## 快速运行

确保已安装 Node.js（建议 16+），在仓库根目录执行：

```bash
# 安装项目依赖
npm install

# 安装 lowcode 运行所需依赖（只需执行一次）
npm install zustand @dnd-kit/core @dnd-kit/sortable @dnd-kit/utilities

# 启动开发服务器（若使用 Vite）
npm run dev
```

或使用 `yarn`：

```bash
yarn
yarn add zustand @dnd-kit/core @dnd-kit/sortable @dnd-kit/utilities
yarn dev
```

打开浏览器访问 Vite 提供的本地地址（通常 `http://localhost:5173`）。

## 已实现功能（示例）

- 示例组件：Button、Input、DatePicker、RadioGroup、Select（都在 `src/lowcode/components/ui`）。
- 组件 meta：每个组件对应 `meta.ts`，声明 `propsSchema`，用于属性面板自动生成表单。
- 拖拽排序：画布中的顶层组件可拖拽排序。
- 选中与属性编辑：点击（capture 阶段）选中组件，右侧面板可编辑属性并同步到画布。
- Undo/Redo：Cmd/Ctrl+Z 撤销，Cmd/Ctrl+Shift+Z 或 Ctrl+Y 重做。

## 如何添加新组件

1. 在 `src/lowcode/components/ui/` 新建组件文件夹，如 `MyWidget/`，添加 `index.tsx` 与 `meta.ts`。
2. 在 `src/lowcode/components/registry.ts` 中注册组件与 meta，或在运行时调用 `registerComponent(name, impl, meta)`。
3. 在 `meta.propsSchema` 中声明属性类型，属性面板将根据类型自动渲染控件。若需要自定义控件，添加到 `panels/PropertyPanel/controls/` 并在 `PropertyPanel` 中映射。

示例 `meta`：
```ts
export const meta = {
	displayName: 'MyWidget',
	propsSchema: {
		text: { type: 'string', default: '按钮' },
		size: { type: 'number', default: 12 },
		options: { type: 'array', default: [] }
	}
}
```

## 建议的下一步改进

- 支持从组件库向画布拖拽添加组件（当前只支持画布内排序）。
- 为 `style` 提供更细粒度的样式编辑器（宽度/高度/颜色/边距等）。
- 将历史记录改为差异（delta）存储或使用 `immer` 压缩大文档的快照。
- 为 `OptionsEditor` 增加拖拽排序与 value 唯一性校验。

## 维护与贡献

欢迎把改进合并回主分支。开发时请关注 React StrictMode（开发环境可能导致 `useEffect` 双次执行），store 层已实现去重保护以避免重复插入示例组件。


更多细节请查看 `src/lowcode` 目录中的源代码与注释。

