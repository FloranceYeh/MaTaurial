import { useRef, useState, type JSX } from 'react';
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

// 960px 及以上是常驻侧边抽屉，更窄时降级为临时抽屉。
const PERSISTENT_DRAWER_QUERY = '(min-width: 960px)';

const prefersPersistentDrawer = (): boolean =>
  typeof window !== 'undefined' && window.matchMedia(PERSISTENT_DRAWER_QUERY).matches;

/**
 * 应用外壳：顶栏 + 抽屉 + 自行滚动的圆角内容面板。
 */
const AppShell = (): JSX.Element => {
  const { pathname } = useLocation();
  const { t } = useI18n();
  const destination = findDestination(pathname);
  const drawerRef = useRef<M3eDrawerContainerElement>(null);
  const [drawerOpen, setDrawerOpen] = useState(prefersPersistentDrawer);

  const handleDrawerChange = (event: Event): void => {
    const container = drawerRef.current;
    if (!container || event.target !== container) return;
    setDrawerOpen(container.start);
  };

  /** 窄屏跳转后收起抽屉。 */
  const closeDrawer = (): void => {
    if (prefersPersistentDrawer()) return;
    if (drawerRef.current) {
      drawerRef.current.start = false;
    }
    setDrawerOpen(false);
  };

  return (
    <div className='grid h-dvh grid-cols-[minmax(0,1fr)] grid-rows-[auto_minmax(0,1fr)] overflow-hidden overscroll-none bg-surface-container text-on-surface'>
      <a
        className='absolute -top-16 start-4 z-10 select-none rounded-full bg-primary px-5 py-2.5 text-on-primary no-underline transition-[top] duration-150 ease-out focus-visible:top-3 focus-visible:outline-solid focus-visible:outline-3 focus-visible:outline-primary focus-visible:outline-offset-2'
        href={`#${CONTENT_ID}`}
        onClick={(event): void => {
          event.preventDefault();
          document.getElementById(CONTENT_ID)?.focus();
        }}
      >
        {t('app.skip')}
      </a>

      <header className='min-w-0 select-none overflow-hidden [padding-block-start:env(safe-area-inset-top,0px)] [padding-inline:env(safe-area-inset-left,0px)_env(safe-area-inset-right,0px)]'>
        <AppBar destination={destination} drawerOpen={drawerOpen} />
      </header>

      <div className='min-h-0 min-w-0 overflow-hidden overscroll-none'>
        <M3eDrawerContainer
          ref={drawerRef}
          className='block h-full min-w-0 [--m3e-drawer-container-color:var(--md-sys-color-surface-container)] [--m3e-modal-drawer-container-color:var(--md-sys-color-surface-container)] [--m3e-drawer-container-width:268px]'
          start={drawerOpen}
          startMode='auto'
          onChange={handleDrawerChange}
        >
          <Navigation drawerId={NAV_DRAWER_ID} onNavigate={closeDrawer} />

          <main className='h-full min-h-0 min-w-0 overscroll-none [padding:0_calc(12px+env(safe-area-inset-right,0px))_calc(12px+env(safe-area-inset-bottom,0px))_calc(12px+env(safe-area-inset-left,0px))] max-[600px]:[padding:0_calc(8px+env(safe-area-inset-right,0px))_calc(8px+env(safe-area-inset-bottom,0px))_calc(8px+env(safe-area-inset-left,0px))]'>
            <div
              id={CONTENT_ID}
              className='h-full overflow-hidden rounded-[28px] bg-surface outline-none max-[600px]:rounded-[20px]'
              tabIndex={-1}
            >
              {/* 内层滚动，外层裁剪圆角 */}
              <div className='app-scrollbar h-full overflow-y-auto overscroll-contain scroll-smooth motion-reduce:scroll-auto'>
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
