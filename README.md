# MaTaurial

English | [简体中文](README.zh-CN.md)

A template for apps built with React 19, Material 3 Expressive (M3E) Web Components, Tailwind CSS 4.3 and Tauri 2. Tailwind CSS handles layout and styling. Theme, routing, drawer navigation and two Rust commands are already wired.

## Preview

| Welcome                                  | Component gallery                         |
| ---------------------------------------- | ----------------------------------------- |
| ![Welcome](docs/screenshots/welcome.png) | ![Gallery](docs/screenshots/showcase.png) |

| Appearance                                         | Drawer on a narrow screen                            |
| -------------------------------------------------- | ---------------------------------------------------- |
| ![Appearance](docs/screenshots/theme-settings.png) | ![Narrow drawer](docs/screenshots/mobile-drawer.png) |

| Mobile home                                         | Mobile gallery                                          | Mobile appearance                                                |
| --------------------------------------------------- | ------------------------------------------------------- | ---------------------------------------------------------------- |
| ![Mobile home](docs/screenshots/mobile-welcome.png) | ![Mobile gallery](docs/screenshots/mobile-showcase.png) | ![Mobile appearance](docs/screenshots/mobile-theme-settings.png) |

## Stack

| Layer         | Choice                                                                         |
| ------------- | ------------------------------------------------------------------------------ |
| View          | React 19 + TypeScript 6 (strict)                                               |
| Design system | [M3E](https://matraic.github.io/m3e) Web Components, `@m3e/web` + `@m3e/react` |
| Styles        | Tailwind CSS 4.3 + `@tailwindcss/vite`                                         |
| Icons         | SVG icons from `@m3e/icons`, bundled at build time, offline                    |
| Desktop shell | Tauri 2 (Rust + WebView2 / WKWebView)                                          |
| Build         | Vite 8 + pnpm                                                                  |
| Formatting    | Prettier 3 + EditorConfig                                                      |

## Quick start

See [Template setup](docs/TEMPLATE_SETUP.md) for prerequisites, renaming, security checks, and the first product changes.

```bash
pnpm install      # install dependencies
pnpm dev          # browser preview (Tauri commands fall back)
pnpm tauri:dev    # desktop app with the Rust host
pnpm build        # typecheck and production build
pnpm tauri:build  # package the desktop app
pnpm format       # format with Prettier
pnpm format:check # check formatting only
pnpm typecheck    # typecheck only
```

## Project layout

```
src
├─ components
│  ├─ app-bar          menu, version, language, appearance
│  ├─ app-shell        app bar + drawer + rounded content pane
│  ├─ navigation       drawer menu (m3e-nav-menu)
│  ├─ runtime          runtime card (app_info example)
│  ├─ showcase         gallery cards and sections
│  └─ theme            appearance dialog
├─ i18n                messages, language store, I18nProvider
├─ pages               welcome / components / bridge / about
├─ services            TauriAPI, useTauriApi, snackbar, icon registry
├─ theme               ThemeProvider (m3e-theme boundary)
├─ types               module declaration for `@m3e/icons`
├─ utils               routes, destinations, constants
├─ App.tsx             providers and HashRouter
├─ global.css          Tailwind theme, reset, scrollbars
└─ main.tsx            entry
src-tauri              commands, window, plugins, capabilities
```

## Languages

- `src/i18n/en.ts` is the source; `src/i18n/zh.ts` must cover the same keys.
- English is the default. The app-bar button switches languages, stores the choice in localStorage, and updates `<html lang>` and the title.
- The language store lives outside React, so plain modules (such as the browser fallback in `TauriAPI`) can translate too.
- Gallery demo copy stays in English to match the M3E docs; the rest of the page is translated.

## Theming

- `src/theme/ThemeProvider.tsx` wraps the app in `m3e-theme`; color, density and motion come from it.
- The appearance dialog covers light/dark/system, seed color, density (-3 to +1) and expressive motion.
- Only preferences are stored. Styles use the `--md-sys-color-*` roles.
- Menus and snackbars mount under `<body>`, so `ThemeProvider` mirrors `--md-sys-*` onto `<html>`.

## Layout

- Top app bar; `m3e-drawer-container` below it holds the drawer and the main area.
- The main area is a rounded `surface` with its own scroll container.
- The drawer is persistent at 960px and up, pushes at 600–959px, and overlays below that. The menu button uses `m3e-drawer-toggle`.
- On mobile the app bar keeps clear of the status bar and the content pane clears the home indicator.
- Narrow screens use 8px gutters and single-column grids; wide gallery cards span two columns once the container is 496px.

## Component gallery

The Components page follows the M3E overview: eyebrow, title and intro, search with a match count, and collapsible categories. Each cell is a live example with the component name underneath, covering 58 components across six categories.

## Tauri bridge

`src-tauri/src/lib.rs` registers two commands:

| Command                 | Purpose                                                        |
| ----------------------- | -------------------------------------------------------------- |
| `greet(name, language)` | Returns a greeting in the requested language                   |
| `app_info()`            | Returns app name, version, Tauri version, OS, and architecture |

`src/services/TauriAPI.ts` wraps them and falls back to placeholder data in the browser. Links open through `@tauri-apps/plugin-opener` (`opener:default` in the capability file).

## Formatting

- Prettier config is in `.prettierrc` (2 spaces, single quotes, LF, 100 columns); `.editorconfig` and `.gitattributes` keep line endings consistent.
- Path aliases match Vite: `@components` `@pages` `@hooks` `@services` `@theme` `@utils` `@assets` `@i18n`.
- `.vscode/settings.json` points at the M3E Custom Elements Manifest for component completion.

## Notes

- Browser preview has no Rust host, so commands return placeholder data and the page says so.
- `greet` falls back to English for unknown languages.
- The build warns about a main chunk over 500 kB from M3E and the icons; add route-level imports if the size matters.

## Credits

The structure follows [Tauronic](https://github.com/rgilsimoes/tauronic): components/pages/services/theme layers, `src-tauri` alongside the web app, editor and formatting setup. The design system is M3E, not Ionic.

## License

[MIT](LICENSE) © 2026 FloranceYeh
