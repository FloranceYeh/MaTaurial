import type { JSX } from 'react';
import { HashRouter } from 'react-router-dom';
import AppShell from '@components/app-shell/AppShell';
import { I18nProvider } from '@i18n/I18nProvider';
import { ThemeProvider } from '@theme/ThemeProvider';

/**
 * 根组件：语言与主题各一层边界，路由用 Hash 模式适配 Tauri 的自定义协议。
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
