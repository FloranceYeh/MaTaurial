import type { JSX } from 'react';
import { useLocation } from 'react-router-dom';
import { M3eIcon } from '@m3e/react/icon';
import { M3eNavMenu, M3eNavMenuItem } from '@m3e/react/nav-menu';
import { useI18n } from '@i18n/I18nProvider';
import { destinations } from '@utils/destinations';

type NavigationProps = {
  /** 抽屉元素的 id，供 m3e-drawer-toggle 关联。 */
  drawerId: string;
  /** 点击目的地后的回调，用于窄屏收起抽屉。 */
  onNavigate: () => void;
};

/**
 * 抽屉导航。用 `m3e-nav-menu`，链接是真实 href，当前路由用 `selected` 同步。
 */
const Navigation = ({ drawerId, onNavigate }: NavigationProps): JSX.Element => {
  const { pathname } = useLocation();
  const { t } = useI18n();

  return (
    <nav
      slot='start'
      id={drawerId}
      className='flex h-full w-67 select-none flex-col gap-2 p-[12px_0_calc(16px+env(safe-area-inset-bottom,0px))]'
      aria-label={t('nav.aria')}
    >
      <M3eNavMenu className='app-scrollbar min-h-0 flex-1 overflow-y-auto'>
        {destinations.map((destination) => (
          <M3eNavMenuItem
            key={destination.path}
            href={`#${destination.path}`}
            selected={pathname === destination.path}
            onClick={onNavigate}
          >
            <M3eIcon slot='icon' name={destination.icon} aria-hidden='true' />
            <span slot='label'>{t(destination.labelKey)}</span>
          </M3eNavMenuItem>
        ))}
      </M3eNavMenu>

      <p className='m-0 px-5 pt-2 text-[0.75rem] tracking-[0.02em] text-on-surface-variant'>
        React · M3E · Tailwind CSS · Tauri
      </p>
    </nav>
  );
};

export default Navigation;
