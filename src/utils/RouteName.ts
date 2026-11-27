/**
 * 路由表。Hash 路由适配 Tauri 自定义协议下的静态资源加载。
 */
export const RouteName = {
  WELCOME: '/',
  SHOWCASE: '/showcase',
  INTEGRATIONS: '/integrations',
  ABOUT: '/about',
} as const;

export type RoutePath = (typeof RouteName)[keyof typeof RouteName];
