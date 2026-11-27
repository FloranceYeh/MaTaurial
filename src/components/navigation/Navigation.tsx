import type { JSX } from 'react';
import { useLocation } from 'react-router-dom';
import { M3eIcon } from '@m3e/react/icon';
import { M3eNavBar, M3eNavItem } from '@m3e/react/nav-bar';
import { M3eNavRail } from '@m3e/react/nav-rail';
import { destinations } from '@utils/destinations';
import './Navigation.css';

type NavigationProps = {
  /** rail：宽屏侧边导航；bar：窄屏底部导航。 */
  variant: 'bar' | 'rail';
};

/**
 * 主导航。
 *
 * 两种形态共享同一份目的地与同一套路由状态：这里只按可用宽度渲染其中一种，
 * 另一种不会以"隐藏但可聚焦"的形式留在 DOM 里。
 * 使用真实 `href`（Hash 路由），因此链接可以被读屏、被中键新开，也支持键盘操作。
 */
const Navigation = ({ variant }: NavigationProps): JSX.Element => {
  const { pathname } = useLocation();

  const items = destinations.map((destination) => (
    <M3eNavItem
      key={destination.path}
      href={`#${destination.path}`}
      selected={pathname === destination.path}
    >
      <M3eIcon slot='icon' name={destination.icon} aria-hidden='true' />
      {destination.label}
    </M3eNavItem>
  ));

  if (variant === 'rail') {
    return (
      <M3eNavRail className='navigation navigation--rail' mode='expanded' aria-label='主导航'>
        {items}
      </M3eNavRail>
    );
  }

  return (
    <M3eNavBar className='navigation navigation--bar' aria-label='主导航'>
      {items}
    </M3eNavBar>
  );
};

export default Navigation;
