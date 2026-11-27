import type { JSX } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import AppBar from '@components/app-bar/AppBar';
import Navigation from '@components/navigation/Navigation';
import { useMediaQuery } from '@hooks/useMediaQuery';
import AboutPage from '@pages/AboutPage';
import IntegrationsPage from '@pages/IntegrationsPage';
import ShowcasePage from '@pages/ShowcasePage';
import WelcomePage from '@pages/WelcomePage';
import { CONTENT_ID } from '@utils/constants';
import { findDestination } from '@utils/destinations';
import { RouteName } from '@utils/RouteName';
import './AppShell.css';

/** 600px 起切换为侧边导航轨道；与 CSS 中的断点保持一致。 */
const WIDE_LAYOUT_QUERY = '(min-width: 600px)';

/**
 * 应用外壳。
 *
 * 布局：顶栏吸附在内容区顶部，宽屏时左侧为导航轨道，窄屏时底部为导航栏。
 * 滚动只发生在主内容区，顶栏与导航始终可见。
 */
const AppShell = (): JSX.Element => {
  const isWide = useMediaQuery(WIDE_LAYOUT_QUERY);
  const { pathname } = useLocation();
  const destination = findDestination(pathname);

  const focusContent = (): void => {
    document.getElementById(CONTENT_ID)?.focus();
  };

  return (
    <div className='app-shell'>
      <a
        className='app-shell__skip'
        href={`#${CONTENT_ID}`}
        onClick={(event): void => {
          event.preventDefault();
          focusContent();
        }}
      >
        跳到主要内容
      </a>

      <div className='app-shell__body'>
        {isWide ? <Navigation variant='rail' /> : null}

        <main id={CONTENT_ID} className='app-shell__content' tabIndex={-1}>
          <AppBar destination={destination} />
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
      </div>

      {isWide ? null : <Navigation variant='bar' />}
    </div>
  );
};

export default AppShell;
