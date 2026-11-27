import type { MessageKey } from '@i18n';
import { RouteName, type RoutePath } from '@utils/RouteName';

/** 一个主导航目的地。图标名对应已在 IconRegistry 中注册的 M3E 图标。 */
export type Destination = {
  path: RoutePath;
  /** 导航文案的翻译键，切换语言时无需重建导航数据。 */
  labelKey: MessageKey;
  icon: string;
};

/**
 * 单一数据源：导航、顶栏标题与路由共用这一份目的地定义，
 * 避免出现多套导航状态。
 */
export const destinations: readonly Destination[] = [
  {
    path: RouteName.WELCOME,
    labelKey: 'nav.home',
    icon: 'rocket_launch',
  },
  {
    path: RouteName.SHOWCASE,
    labelKey: 'nav.showcase',
    icon: 'widgets',
  },
  {
    path: RouteName.INTEGRATIONS,
    labelKey: 'nav.integrations',
    icon: 'extension',
  },
  {
    path: RouteName.ABOUT,
    labelKey: 'nav.about',
    icon: 'info',
  },
];

/** 根据当前路径找到目的地，未知路径回退到第一个（首页）。 */
export const findDestination = (pathname: string): Destination =>
  destinations.find((destination) => destination.path === pathname) ?? destinations[0];
