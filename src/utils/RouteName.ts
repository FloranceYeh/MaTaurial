/**
 * 路由表。
 *
 * 使用 Hash 路由，是因为 Tauri 在生产环境通过自定义协议加载静态文件，
 * 避免刷新时由服务端处理 history 路径。
 */
export const RouteName = {
  WELCOME: '/',
  SHOWCASE: '/showcase',
  INTEGRATIONS: '/integrations',
  ABOUT: '/about',
} as const;

export type RoutePath = (typeof RouteName)[keyof typeof RouteName];
