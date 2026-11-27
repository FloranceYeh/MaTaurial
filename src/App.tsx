import type { JSX } from 'react';
import { HashRouter } from 'react-router-dom';
import AppShell from '@components/app-shell/AppShell';
import { ThemeProvider } from '@theme/ThemeProvider';

/**
 * 应用根组件。
 *
 * 主题层在最外层，保证所有 M3E 组件共享同一套配色/密度/动效；
 * 路由使用 Hash 模式，适配 Tauri 自定义协议下的静态资源加载。
 */
const App = (): JSX.Element => (
  <ThemeProvider>
    <HashRouter>
      <AppShell />
    </HashRouter>
  </ThemeProvider>
);

export default App;
