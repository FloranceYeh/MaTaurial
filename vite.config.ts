import { readFileSync } from 'node:fs';
import { fileURLToPath, URL } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const pkg = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf-8')) as {
  name: string;
  version: string;
};

/** Tauri 在移动端调试时会注入该变量，用于局域网热更新。 */
const host = process.env.TAURI_DEV_HOST;

const src = (path: string): string => fileURLToPath(new URL(`./src/${path}`, import.meta.url));

export default defineConfig({
  plugins: [react()],

  define: {
    __APP_NAME__: JSON.stringify(pkg.name),
    __APP_VERSION__: JSON.stringify(pkg.version),
  },

  resolve: {
    // 不启用 "development" 导出条件：M3E 依赖的 Lit 开发版会在构造 m3e-select /
    // m3e-date-input 这类组件时抛 class-field shadowing 错误，改用其生产版即可正常渲染。
    conditions: ['import', 'module', 'browser', 'default'],
    alias: {
      '@components': src('components'),
      '@pages': src('pages'),
      '@hooks': src('hooks'),
      '@services': src('services'),
      '@theme': src('theme'),
      '@utils': src('utils'),
      '@assets': src('assets'),
      '@i18n': src('i18n'),
    },
  },

  // Tauri 相关：保持控制台中的 Rust 报错可见，并固定端口。
  clearScreen: false,
  server: {
    port: 1420,
    strictPort: true,
    host: host || false,
    hmr: host ? { protocol: 'ws', host, port: 1421 } : undefined,
    watch: { ignored: ['**/src-tauri/**'] },
  },
  build: {
    // Tauri 使用的 WebView 版本比浏览器更可控，按 WebView2 / WKWebView 基线编译。
    target: 'chrome105',
    sourcemap: !!process.env.TAURI_ENV_DEBUG,
  },
});
