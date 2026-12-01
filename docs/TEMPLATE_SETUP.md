# Start a project from MaTaurial

MaTaurial is a React 19 + TypeScript + Tauri 2 starter with Material 3 Expressive (M3E) components and Tailwind CSS 4.3 for layout and styling. It includes a responsive app shell, theme and language preferences, an interactive M3E gallery, and small Rust IPC examples. Keep the gallery as a component reference or remove the showcase pages when building a focused product.

## Requirements

- Node.js 20.19+ or 22.12+
- pnpm 10
- Rust stable with the target toolchain installed
- Tauri platform prerequisites: WebView2 and Microsoft C++ Build Tools on Windows; Xcode command-line tools on macOS; and the WebKitGTK development packages documented by Tauri on Linux

See the current [Tauri prerequisites](https://v2.tauri.app/start/prerequisites/) for platform-specific packages and mobile setup.

## Create your project

1. Use GitHub's **Use this template** action, or clone the repository and create your own remote.
2. Install dependencies with `pnpm install`.
3. Run `pnpm dev` for the browser preview or `pnpm tauri:dev` for the desktop app.
4. Run `pnpm typecheck`, `pnpm format:check`, and `pnpm build` before committing.

## Rename the starter app

Search for `MaTaurial`, `mataurial`, and `top.florance.mataurial`, then update every project-specific occurrence. In particular, check:

- `package.json` and `pnpm-lock.yaml` package name
- `src-tauri/Cargo.toml`, `src-tauri/Cargo.lock`, and the Rust crate reference in `src-tauri/src/main.rs`
- `src-tauri/tauri.conf.json` product name, window title, and reverse-domain identifier
- `src/utils/constants.ts` display name and browser storage keys
- `index.html` title, app icon files in `src-tauri/icons`, and translated app-name text in `src/i18n`
- README title, screenshots, license attribution, and repository links

Use a unique reverse-domain identifier such as `com.example.product`; do not ship `top.florance.mataurial` in your application. After changing the Cargo package name, regenerate the lockfile from `src-tauri` with `cargo check` and confirm the crate name in `src-tauri/src/main.rs` matches.

Changing storage keys starts fresh theme and language preferences for users upgrading from the starter. If you need to preserve them, add a migration instead of changing the keys blindly.

## Security before release

The starter sets `app.security.csp` to `null` to keep the component gallery easy to extend. That disables Content Security Policy. Before shipping an application, define and test a restrictive CSP for the resources and style behavior your app actually uses. Keep Tauri capabilities least-privilege: add plugin permissions only when the app needs them, and scope filesystem access narrowly.

## First product changes

- Replace the demo greeting and `app_info` commands in `src-tauri/src/lib.rs` with product-specific Rust commands.
- Update `src-tauri/capabilities/default.json` whenever plugin access changes.
- Add product routes under `src/pages` and navigation entries in the app shell.
- Replace the starter icon set in `src-tauri/icons` and preview images in `docs/screenshots`.
- Remove unused showcase content, dependencies, and demo permissions as appropriate.
