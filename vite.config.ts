import { readFileSync } from 'node:fs';
import { fileURLToPath, URL } from 'node:url';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

const pkg = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf-8')) as {
  name: string;
  version: string;
};

/** Tauri 移动端调试注入的局域网地址。 */
const host = process.env.TAURI_DEV_HOST;

const src = (path: string): string => fileURLToPath(new URL(`./src/${path}`, import.meta.url));

export default defineConfig({
  plugins: [react(), tailwindcss()],

  define: {
    __APP_NAME__: JSON.stringify(pkg.name),
    __APP_VERSION__: JSON.stringify(pkg.version),
  },

  resolve: {
    // 不启用 development 导出条件：Lit 开发版会让 m3e-select 等组件抛
    // class-field shadowing 错误，改用生产版即可正常渲染。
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

  // 保留 Rust 报错输出，固定端口。
  clearScreen: false,
  server: {
    port: 1420,
    strictPort: true,
    host: host || false,
    hmr: host ? { protocol: 'ws', host, port: 1421 } : undefined,
    watch: { ignored: ['**/src-tauri/**'] },
  },
  build: {
    // Tailwind CSS 4 的浏览器基线。
    target: ['chrome111', 'safari16.4', 'firefox128'],
    sourcemap: !!process.env.TAURI_ENV_DEBUG,
  },
});
