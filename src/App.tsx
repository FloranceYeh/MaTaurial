import type { JSX } from 'react';
import { HashRouter } from 'react-router-dom';
import AppShell from '@components/app-shell/AppShell';
import { I18nProvider } from '@i18n/I18nProvider';
import { ThemeProvider } from '@theme/ThemeProvider';

/**
 * 应用根组件。
 *
 * 语言与主题各自是一个边界：语言决定文案与 `<html lang>`，主题决定配色、
 * 密度与动效。路由使用 Hash 模式，适配 Tauri 自定义协议下的静态资源加载。
 */
const App = (): JSX.Element => (
  <I18nProvider>
    <ThemeProvider>
      <HashRouter>
        <AppShell />
      </HashRouter>
    </ThemeProvider>
  </I18nProvider>
);

export default App;
