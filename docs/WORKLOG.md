# 工作留痕

记录 MaTaurial 模板从脚手架到可用模板的过程、关键决策与验证方式。
每次提交对应一个可回溯的步骤，`git log` 里有完整信息。

## 2026-11-27

### 目标

在 MaTaurial 里做一个 React + M3E（Material 3 Expressive Web Components）+ Tauri 的模板，
工程结构参考 Tauronic（只参考结构，不使用 Ionic），代码用 Prettier 规范，过程分步提交。

### 步骤与提交

| 提交                      | 内容                                                                                                                                                                                                     |
| ------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `7134ede` chore(tooling)  | 引入 Prettier（`.prettierrc` / `.prettierignore`）、EditorConfig、`.gitattributes`（统一 LF）、VS Code 推荐扩展与 M3E Custom Elements Manifest 补全配置                                                  |
| `5e5a125` feat(shell)     | 依赖换成 `@m3e/web` / `@m3e/react` / `@m3e/icons` + React Router；建立路径别名、Hash 路由、`ThemeProvider`（`m3e-theme` 边界，偏好持久化）、标题栏与外观设置对话框、四个页面占位                         |
| `4237dde` refactor(shell) | 导航改为抽屉：`m3e-drawer-container` 包住页面，`m3e-nav-menu` 作为侧栏，`m3e-drawer-toggle` 控制开合；窄屏跳转后自动收起                                                                                 |
| `dbf96b0` refactor(shell) | 外壳改为"标题栏 + 侧边栏包裹圆角内容面板"，主内容独立滚动；品牌与版本号移入标题栏                                                                                                                        |
| `eb62fa8` feat(welcome)   | `services/TauriAPI`（`greet` / `app_info` / `openExternal` 的类型化封装，浏览器降级）、`useTauriApi`、`snackbar`；欢迎页（技术栈 chip、可复制的命令、特性卡片、目录结构、运行时信息）                    |
| `a338dab` feat(showcase)  | 组件展示页第一版（按操作 / 输入 / 反馈 / 容器分组）                                                                                                                                                      |
| `8d40239` style(shell)    | 顶栏与侧栏背景改用应用底色；内容面板拆成"圆角裁剪 + 内层滚动"；全局细滚动条跟随主题                                                                                                                      |
| `d7e6dc8` refactor(m3e)   | 组件展示改为按类别分区的卡片网格（每卡一个组件 + 标签名）；下拉改用 `m3e-autocomplete`；主题设置改用 `m3e-radio-group` + `m3e-theme-icon` + `m3e-heading`；各页列表改用 `m3e-list`；移除页面内的文档链接 |
| `c6e51ef` feat(tauri)     | `lib.rs` 注册 `greet` 与 `app_info`（返回应用名 / 版本 / Tauri 版本 / OS / 架构，camelCase）；`tauri.conf.json` 产品名、标识符与窗口尺寸                                                                 |

### 关键决策

1. **只参考 Tauronic 的目录结构**：沿用 `src/{components,pages,services,theme,utils}` 分层、`src-tauri` 并列、编辑器与格式化配置；
   设计系统、组件与样式全部换成 M3E，不引入 Ionic。
2. **主题只有一个来源**：`m3e-theme` 包住整个应用，颜色只消费 `--md-sys-color-*`；外观设置保存的是"偏好"而不是生成后的色板。
3. **导航只有一份状态**：抽屉、标题栏与路由共用 `RouteName` / `destinations` 与当前路径；
   宽屏常驻抽屉（`start-mode="auto"` → side）、窄屏遮罩式抽屉，不渲染隐藏但可聚焦的重复导航。
4. **图标走 SVG 而不是字体**：`@m3e/icons` 在构建期注册，桌面端离线也有图标。
5. **浏览器预览可用**：所有 Tauri 调用都有 `isTauri()` 分支，`pnpm dev` 下页面仍然完整，只是命令降级为占位数据。

### 验证方式

- `pnpm typecheck`（`tsc --noEmit`）与 `pnpm build` 每一步都通过。
- `cargo check`（src-tauri）通过。
- 用无头 Chrome 打开 `pnpm dev` 的页面，检查：控制台无报错、`m3e-theme` 生效、抽屉开合与跳转、窄屏布局、组件示例交互
  （按钮、开关、单选、滑块、对话框、autocomplete 下拉、snackbar）。

### 已知问题

- `@m3e/web@2.13.7` 的 `m3e-select` 放进 `m3e-form-field` 会抛 Lit class-field shadowing 错误、无法渲染；
  下拉选择因此使用官方文档的 `m3e-form-field` + `input` + `m3e-autocomplete` 组合。
- 生产构建主 chunk 约 780 kB（M3E 组件与图标），提示超过 500 kB；后续可按路由动态导入拆包。

### 后续可做

- 按路由做 `React.lazy` 拆包，降低首屏体积。
- 增加单元测试与 Tauri 端集成测试脚本。
- 补充 CI（typecheck + format:check + build）。

### 追加修复（同日）

- `197cd4d` fix(theme)：M3E 的下拉面板 / 菜单 / snackbar 会挂到 `<body>` 下，位于 `m3e-theme` 子树之外，
  拿不到 `--md-sys-*` 变量，浅色/深色切换时仍用默认配色。`ThemeProvider` 现在把 `m3e-theme` 生成的
  `--md-sys-*` 镜像到 `<html>`，并在主题 `change` 事件与设置变化后同步；已验证 autocomplete 面板在
  浅色、深色、以及运行时切换后都会跟着变色。

### 追加：首页配色收敛

- `c3d1d78` 之后首页主色块偏鲜艳，与页面其它区域不协调。改为中性 `surface-container-low` 卡片承载标题与入口，
  装饰形状与图标底色统一用 `secondary-container` / `on-secondary-container` 成对角色，不再覆盖组件颜色；
  标题回到模板名，不再加入问候语。
- 首页首屏与外层结构改为 `m3e-card` 承载（`33d0792`）；组件页按官方总览重写为「标题 + 搜索 + 分类折叠面板 + 画廊格子」，组件扩到 41 个（`273bf7f`），并按要求去掉了指向文档的箭头。
- 画册里移除了 `m3e-select`、`m3e-paginator` 与 `m3e-date-input` 三项：前两者会触发 `@m3e/web@2.13.7` 已知的 class-field shadowing 缺陷，date-input 需要额外配置才能渲染，先不放进模板。
