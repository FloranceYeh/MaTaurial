import type { MessageKey } from '@i18n';
import { RouteName, type RoutePath } from '@utils/RouteName';

/** 一个导航目的地，图标需已在 IconRegistry 注册。 */
export type Destination = {
  path: RoutePath;
  /** 导航文案的翻译键。 */
  labelKey: MessageKey;
  icon: string;
};

/**
 * 导航、顶栏和路由共用的目的地列表。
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
