# MaTaurial

[English](README.md) | 简体中文

用 React 19、Material 3 Expressive（M3E）Web Components、Tailwind CSS 4.3 和 Tauri 2 搭应用模板。Tailwind CSS 用于布局和样式。主题、路由、抽屉导航和两个 Rust 命令都已接好。

## 界面预览

| 欢迎页                                  | 组件展示                                   |
| --------------------------------------- | ------------------------------------------ |
| ![欢迎页](docs/screenshots/welcome.png) | ![组件展示](docs/screenshots/showcase.png) |

| 外观设置                                         | 窄屏抽屉                                        |
| ------------------------------------------------ | ----------------------------------------------- |
| ![外观设置](docs/screenshots/theme-settings.png) | ![窄屏抽屉](docs/screenshots/mobile-drawer.png) |

| 移动端首页                                         | 移动端组件页                                          | 移动端外观设置                                                |
| -------------------------------------------------- | ----------------------------------------------------- | ------------------------------------------------------------- |
| ![移动端首页](docs/screenshots/mobile-welcome.png) | ![移动端组件页](docs/screenshots/mobile-showcase.png) | ![移动端外观设置](docs/screenshots/mobile-theme-settings.png) |

## 技术栈

| 层       | 选型                                                                                |
| -------- | ----------------------------------------------------------------------------------- |
| 视图     | React 19 + TypeScript 6（严格模式）                                                 |
| 设计系统 | [M3E](https://matraic.github.io/m3e) Web Components，`@m3e/web` + `@m3e/react` 绑定 |
| 样式     | Tailwind CSS 4.3 + `@tailwindcss/vite`                                              |
| 图标     | `@m3e/icons` 的 SVG 图标，构建期打包，离线可用                                      |
| 桌面壳   | Tauri 2（Rust + WebView2 / WKWebView）                                              |
| 构建     | Vite 8 + pnpm                                                                       |
| 规范     | Prettier 3 + EditorConfig                                                           |

## 快速开始

首次使用请先看[模板初始化指南](docs/TEMPLATE_SETUP.md)，了解环境要求、改名清单和发布前安全检查。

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
│  ├─ app-bar          菜单、版本号、语言与外观
│  ├─ app-shell        标题栏 + 抽屉 + 圆角内容面板
│  ├─ navigation       抽屉导航（m3e-nav-menu）
│  ├─ runtime          运行时信息卡片（app_info 示例）
│  ├─ showcase         组件展示的卡片与分区
│  └─ theme            外观设置对话框
├─ i18n                文案表、语言存储与 I18nProvider
├─ pages               欢迎 / 组件 / 桥接 / 关于
├─ services            TauriAPI、useTauriApi、snackbar、图标注册
├─ theme               ThemeProvider（m3e-theme 边界）
├─ types               `@m3e/icons` 的模块声明
├─ utils               路由表、目的地、常量
├─ App.tsx             语言与主题边界、HashRouter
├─ global.css          Tailwind 主题、重置、滚动条
└─ main.tsx            入口
src-tauri              Rust 端：命令、窗口、插件与能力清单
```

## 语言

- `src/i18n/en.ts` 是源语言，`src/i18n/zh.ts` 必须覆盖同一组键。
- 默认英文。顶栏的语言按钮在中文 / English 之间切换，选择写入 localStorage，并同步 `<html lang>` 与页面标题。
- 语言存放在 React 外部的 store 里，普通模块（如 `TauriAPI` 的浏览器占位信息）也能读到。
- 画廊里的示例文案保留英文，便于和 M3E 文档对照；页面其余部分照常翻译。

## 主题

- `src/theme/ThemeProvider.tsx` 用 `m3e-theme` 包住应用，配色、密度与动效由它生成。
- 外观设置可改浅色 / 深色 / 跟随系统、种子色、密度（-3 ~ +1）与表达性动效。
- 只持久化偏好，样式只消费 `--md-sys-color-*` 语义色。
- 菜单与 snackbar 挂在 `<body>` 下，所以 `ThemeProvider` 把 `--md-sys-*` 镜像到 `<html>`。

## 布局

- 顶栏横跨顶部，`m3e-drawer-container` 在其下方承载抽屉与主内容。
- 主内容是带圆角的 `surface` 面板，自己滚动。
- 抽屉在 960px 及以上常驻，600–959px 为 push，更窄为遮罩式；菜单按钮通过 `m3e-drawer-toggle` 联动。
- 移动端顶栏让出状态栏，内容面板让出底部手势条。
- 窄屏用 8px 外边距与单列网格；画廊宽卡在容器达到 496px 时才占两列。

## 组件展示

"组件"页照 M3E 官方总览组织：小标签、标题与说明、搜索框与匹配计数、按类别折叠的面板。每格是一个可交互的组件示例，下方是组件名，目前覆盖 58 个组件、六个分类。

## Tauri 桥接

`src-tauri/src/lib.rs` 注册了两个命令：

| 命令                    | 作用                                     |
| ----------------------- | ---------------------------------------- |
| `greet(name, language)` | 按指定语言返回一句问候                   |
| `app_info()`            | 返回应用名、版本、Tauri 版本、系统与架构 |

`src/services/TauriAPI.ts` 做类型化封装，浏览器预览时返回占位数据；外部链接走 `@tauri-apps/plugin-opener`（能力清单已授予 `opener:default`）。

## 代码规范

- Prettier 配置见 `.prettierrc`（2 空格、单引号、LF、100 列），`.editorconfig` 与 `.gitattributes` 统一换行符。
- 路径别名与 `vite.config.ts` 一致：`@components` `@pages` `@hooks` `@services` `@theme` `@utils` `@assets` `@i18n`。
- `.vscode/settings.json` 指向 M3E 的 Custom Elements Manifest，编辑 HTML/CSS 时有组件补全。

## 说明

- 浏览器预览没有 Rust 宿主，命令返回占位数据，页面里会注明。
- `greet` 收到未知语言时退回英文。
- 构建会提示主 chunk 超过 500 kB（M3E 组件与图标），需要时可按路由拆包。

## 参考

目录结构参考 [Tauronic](https://github.com/rgilsimoes/tauronic)（组件 / 页面 / 服务 / 主题分层、`src-tauri` 并列、编辑器与格式化配置）。设计系统与界面完全基于 M3E，不使用 Ionic。

## 许可证

[MIT](LICENSE) © 2026 FloranceYeh
