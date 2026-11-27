import { useEffect, useRef, useState, type JSX } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { M3eDrawerContainer, type M3eDrawerContainerElement } from '@m3e/react/drawer-container';
import AppBar from '@components/app-bar/AppBar';
import Navigation from '@components/navigation/Navigation';
import { useI18n } from '@i18n/I18nProvider';
import AboutPage from '@pages/AboutPage';
import IntegrationsPage from '@pages/IntegrationsPage';
import ShowcasePage from '@pages/ShowcasePage';
import WelcomePage from '@pages/WelcomePage';
import { CONTENT_ID, NAV_DRAWER_ID } from '@utils/constants';
import { findDestination } from '@utils/destinations';
import { RouteName } from '@utils/RouteName';
import './AppShell.css';

/**
 * `start-mode="auto"` 在 960px 及以上是常驻侧边抽屉（side），
 * 更窄时依次降级为 push / over，属于"临时"抽屉。
 */
const PERSISTENT_DRAWER_QUERY = '(min-width: 960px)';

const prefersPersistentDrawer = (): boolean =>
  typeof window !== 'undefined' && window.matchMedia(PERSISTENT_DRAWER_QUERY).matches;

/**
 * 应用外壳。
 *
 * 结构：标题栏横跨顶部，其下是"侧边抽屉 + 主内容"。
 * 主内容是嵌在应用底色上的一块圆角面板（surface），自己滚动，
 * 顶栏和侧栏因此始终包住内容，不会随页面滚走。
 *
 * 抽屉由 `m3e-drawer-container` 管理：宽屏是常驻侧边抽屉，
 * 窄屏降级为遮罩式抽屉，菜单按钮通过 `m3e-drawer-toggle` 与之联动。
 */
const AppShell = (): JSX.Element => {
  const { pathname } = useLocation();
  const { t } = useI18n();
  const destination = findDestination(pathname);
  const drawerRef = useRef<M3eDrawerContainerElement>(null);
  const [drawerOpen, setDrawerOpen] = useState(prefersPersistentDrawer);

  // 宽屏首次进入时展开抽屉；之后的开合完全交给 M3E。
  useEffect(() => {
    if (drawerRef.current && prefersPersistentDrawer()) {
      drawerRef.current.start = true;
    }
  }, []);

  const handleDrawerChange = (event: Event): void => {
    const container = drawerRef.current;
    if (!container || event.target !== container) return;
    setDrawerOpen(container.start);
  };

  /** 临时抽屉（窄屏）在跳转后收起，常驻抽屉保持展开。 */
  const closeDrawer = (): void => {
    if (prefersPersistentDrawer()) return;
    if (drawerRef.current) {
      drawerRef.current.start = false;
    }
  };

  return (
    <div className='app-shell'>
      <a
        className='app-shell__skip'
        href={`#${CONTENT_ID}`}
        onClick={(event): void => {
          event.preventDefault();
          document.getElementById(CONTENT_ID)?.focus();
        }}
      >
        {t('app.skip')}
      </a>

      <header className='app-shell__bar'>
        <AppBar destination={destination} drawerOpen={drawerOpen} />
      </header>

      <div className='app-shell__body'>
        <M3eDrawerContainer
          ref={drawerRef}
          className='app-shell__drawer'
          startMode='auto'
          onChange={handleDrawerChange}
        >
          <Navigation drawerId={NAV_DRAWER_ID} onNavigate={closeDrawer} />

          <main className='app-shell__main'>
            <div id={CONTENT_ID} className='app-shell__surface' tabIndex={-1}>
              {/* 内层负责滚动，外层负责圆角裁剪，滚动条不会被圆角切断 */}
              <div className='app-shell__scroll'>
                <Routes>
                  <Route path={RouteName.WELCOME} element={<WelcomePage />} />
                  <Route path={RouteName.SHOWCASE} element={<ShowcasePage />} />
                  <Route path={RouteName.INTEGRATIONS} element={<IntegrationsPage />} />
                  <Route path={RouteName.ABOUT} element={<AboutPage />} />
                  <Route path='*' element={<Navigate to={RouteName.WELCOME} replace />} />
                </Routes>
              </div>
            </div>
          </main>
        </M3eDrawerContainer>
      </div>
    </div>
  );
};

export default AppShell;
