import { useEffect, useRef, useState, type JSX } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { M3eDrawerContainer, type M3eDrawerContainerElement } from '@m3e/react/drawer-container';
import AppBar from '@components/app-bar/AppBar';
import Navigation from '@components/navigation/Navigation';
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
 * `m3e-drawer-container` 包住整个页面：左侧导航是抽屉，右侧是内容区。
 * 顶栏吸附在内容区顶部，菜单按钮通过 `m3e-drawer-toggle` 控制抽屉开合。
 *
 * 抽屉的开合由 M3E 自己维护（它会在不同断点自动降级），这里只订阅 `change`
 * 事件把状态同步给顶栏按钮，并在窄屏跳转后主动收起。
 */
const AppShell = (): JSX.Element => {
  const { pathname } = useLocation();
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
        跳到主要内容
      </a>

      <M3eDrawerContainer
        ref={drawerRef}
        className='app-shell__drawer'
        startMode='auto'
        onChange={handleDrawerChange}
      >
        <Navigation drawerId={NAV_DRAWER_ID} onNavigate={closeDrawer} />

        <main id={CONTENT_ID} className='app-shell__content' tabIndex={-1}>
          <AppBar destination={destination} drawerOpen={drawerOpen} />
          <div className='app-shell__page'>
            <Routes>
              <Route path={RouteName.WELCOME} element={<WelcomePage />} />
              <Route path={RouteName.SHOWCASE} element={<ShowcasePage />} />
              <Route path={RouteName.INTEGRATIONS} element={<IntegrationsPage />} />
              <Route path={RouteName.ABOUT} element={<AboutPage />} />
              <Route path='*' element={<Navigate to={RouteName.WELCOME} replace />} />
            </Routes>
          </div>
        </main>
      </M3eDrawerContainer>
    </div>
  );
};

export default AppShell;
