# MaTaurial

React + Material 3 Expressive（M3E）+ Tauri 的桌面端起始模板。

主题、抽屉导航、路由、Rust 命令、代码规范都先接好，克隆下来直接写业务。
界面按"标题栏 + 侧边抽屉包裹圆角内容面板"的方式组织，组件全部来自 M3E 的 Web Components。

## 界面预览

| 欢迎页                                  | 组件展示                                   |
| --------------------------------------- | ------------------------------------------ |
| ![欢迎页](docs/screenshots/welcome.png) | ![组件展示](docs/screenshots/showcase.png) |

| 外观设置                                         | 窄屏抽屉                                        |
| ------------------------------------------------ | ----------------------------------------------- |
| ![外观设置](docs/screenshots/theme-settings.png) | ![窄屏抽屉](docs/screenshots/mobile-drawer.png) |

## 技术栈

| 层       | 选型                                                                               |
| -------- | ---------------------------------------------------------------------------------- |
| 视图     | React 19 + TypeScript 6（严格模式）                                                |
| 设计系统 | [M3E](https://matraic.github.io/m3e) Web Components `@m3e/web` + `@m3e/react` 绑定 |
| 图标     | `@m3e/icons` 的 SVG 图标，构建期打包，离线可用                                     |
| 桌面壳   | Tauri 2（Rust + WebView2 / WKWebView）                                             |
| 构建     | Vite 8 + pnpm                                                                      |
| 规范     | Prettier 3 + EditorConfig，提交前统一格式                                          |

## 快速开始

```bash
pnpm install      # 安装依赖
pnpm dev          # 浏览器预览（Tauri 命令自动降级）
pnpm tauri:dev    # 桌面端调试（会启动 Rust 宿主）
pnpm build        # 类型检查 + 生产构建
pnpm tauri:build  # 打包桌面应用
pnpm format       # Prettier 格式化
pnpm format:check # 只检查格式
pnpm typecheck    # 只做类型检查
```

## 目录结构

```
src
├─ components
│  ├─ app-bar          标题栏：菜单开关、版本号、配色与外观设置
│  ├─ app-shell        外壳：标题栏 + 抽屉 + 圆角内容面板
│  ├─ navigation       抽屉里的导航菜单（m3e-nav-menu）
│  ├─ runtime          运行时信息卡片（app_info 示例）
│  ├─ showcase         组件展示页的卡片与分区
│  └─ theme            外观设置对话框
├─ pages               路由级页面：欢迎 / 组件 / 集成 / 关于
├─ services            TauriAPI、useTauriApi、snackbar、图标注册
├─ theme               ThemeProvider（m3e-theme 边界）与共享布局工具类
├─ types               `@m3e/icons` 的模块声明
├─ utils               路由表、目的地、常量
├─ App.tsx             主题 + HashRouter
├─ global.css          重置、字体、滚动条
└─ main.tsx            入口
src-tauri              Rust 端：命令、窗口、插件与能力清单
```

## 主题

- `src/theme/ThemeProvider.tsx` 用 `m3e-theme` 包住整个应用，配色、密度与动效由它统一生成。
- 外观设置（右上角齿轮）可以选择浅色/深色/跟随系统、品牌种子色、密度（-3 ~ +1）与是否使用表达性动效。
- 用户的选择只持久化"偏好"，调色板每次由 `m3e-theme` 重新生成；自定义样式只消费 `--md-sys-color-*` 语义色。
- M3E 的下拉面板、菜单、snackbar 等浮层会挂到 `<body>` 下，`ThemeProvider` 会把 `--md-sys-*` 镜像到 `<html>`，保证这些浮层也跟随主题变色。

## 布局

- 标题栏横跨顶部，`m3e-drawer-container` 在其下方承载"侧边抽屉 + 主内容"。
- 主内容是嵌在应用底色上的圆角面板（`surface`），自己滚动；应用底色用 `surface-container` 衬托。
- 抽屉在 960px 及以上是常驻侧边栏（side），600–959px 为 push，窄屏为遮罩式；菜单按钮通过 `m3e-drawer-toggle` 与抽屉联动。

## 组件展示

"组件"页照 M3E 官方组件总览的结构组织：带圆点的 eyebrow、标题与说明、搜索框与匹配计数、按类别折叠的面板，
每格里是一个可交互的组件预览，下方是组件名；目前覆盖 41 个组件，分类为操作 / 输入与选择 / 导航 / 内容与布局 / 反馈与沟通。

## Tauri 集成

`src-tauri/src/lib.rs` 注册了两个命令：

| 命令          | 作用                                     |
| ------------- | ---------------------------------------- |
| `greet(name)` | 返回一句中文问候，演示参数传递           |
| `app_info()`  | 返回应用名、版本、Tauri 版本、系统与架构 |

前端在 `src/services/TauriAPI.ts` 里做类型化封装，浏览器预览时用占位数据降级；
外部链接走 `@tauri-apps/plugin-opener`（能力清单已授权 `opener:default`）。

## 代码规范

- Prettier 配置见 `.prettierrc`（2 空格、单引号、LF、100 列），`.editorconfig` 与 `.gitattributes` 统一换行符。
- 路径别名与 `vite.config.ts` 中的 alias 保持一致：`@components` `@pages` `@hooks` `@services` `@theme` `@utils` `@assets`。
- `.vscode/settings.json` 已指向 M3E 的 Custom Elements Manifest，编辑 HTML/CSS 时有组件补全。

## 已知限制

- `@m3e/web@2.13.7` 的 `m3e-select` 放进 `m3e-form-field` 会触发 Lit 的 class-field shadowing 错误而无法渲染，
  因此"下拉选择"使用官方文档里的 `m3e-form-field` + `input` + `m3e-autocomplete` 组合。
- `m3e-form-field` 的文字输入仍使用原生 `input`——这是 M3E 文档给出的标准用法，标签、提示与校验样式都由 form-field 提供。`m3e-paginator` 内部也会构造 `m3e-select`，同样受这个缺陷影响，因此组件画廊里暂时没有分页组件。
- 生产构建会提示主 chunk 超过 500 kB（M3E 组件与图标体积所致）；需要时可按路由动态导入拆包。

## 项目结构与参考

工程结构参考了 [Tauronic](https://github.com/rgilsimoes/tauronic) 的组织方式（组件/页面/服务/主题分层、`src-tauri` 并列、编辑器与格式化配置），
设计系统与界面实现完全基于 M3E，不使用 Ionic。
