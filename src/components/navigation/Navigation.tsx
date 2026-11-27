import type { JSX } from 'react';
import { useLocation } from 'react-router-dom';
import { M3eIcon } from '@m3e/react/icon';
import { M3eNavMenu, M3eNavMenuItem } from '@m3e/react/nav-menu';
import { useI18n } from '@i18n/I18nProvider';
import { destinations } from '@utils/destinations';
import './Navigation.css';

type NavigationProps = {
  /** 抽屉元素的 id，供 m3e-drawer-toggle 关联。 */
  drawerId: string;
  /** 点击目的地后的回调，用于在窄屏收起抽屉。 */
  onNavigate: () => void;
};

/**
 * 主导航（抽屉内容）。
 *
 * 使用 `m3e-nav-menu`：它专为侧边栏 / 抽屉设计，支持多级菜单，
 * 目的地使用真实 `href`（Hash 路由），因此链接语义、键盘操作和中键新开都成立。
 * 当前路由通过 `selected` 与路由状态保持同步，只有一份导航状态。
 */
const Navigation = ({ drawerId, onNavigate }: NavigationProps): JSX.Element => {
  const { pathname } = useLocation();
  const { t } = useI18n();

  return (
    <nav slot='start' id={drawerId} className='navigation' aria-label={t('nav.aria')}>
      <M3eNavMenu className='navigation__menu'>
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

      <p className='navigation__footer muted'>React · M3E · Tauri</p>
    </nav>
  );
};

export default Navigation;
