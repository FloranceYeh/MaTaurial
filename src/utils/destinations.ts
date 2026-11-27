import { RouteName, type RoutePath } from '@utils/RouteName';

/** 一个主导航目的地。图标名对应已在 IconRegistry 中注册的 M3E 图标。 */
export type Destination = {
  path: RoutePath;
  label: string;
  icon: string;
  summary: string;
};

/**
 * 单一数据源：导航栏、导航轨道和顶栏标题共用这一份目的地定义，
 * 避免出现三套导航状态。
 */
export const destinations: readonly Destination[] = [
  {
    path: RouteName.WELCOME,
    label: '欢迎',
    icon: 'rocket_launch',
    summary: '模板说明与下一步',
  },
  {
    path: RouteName.SHOWCASE,
    label: '组件',
    icon: 'widgets',
    summary: 'M3E 组件与主题预览',
  },
  {
    path: RouteName.INTEGRATIONS,
    label: '集成',
    icon: 'extension',
    summary: 'Tauri 命令与系统能力',
  },
  {
    path: RouteName.ABOUT,
    label: '关于',
    icon: 'info',
    summary: '技术栈与版本信息',
  },
];

/** 根据当前路径找到目的地，未知路径回退到第一个（欢迎页）。 */
export const findDestination = (pathname: string): Destination =>
  destinations.find((destination) => destination.path === pathname) ?? destinations[0];
