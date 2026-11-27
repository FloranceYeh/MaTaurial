import { M3eSnackbar } from '@m3e/web/snackbar';

type NotifyOptions = {
  /** 可选操作按钮的文案，例如"撤销"。 */
  action?: string;
  /** 点击操作按钮后的回调。 */
  onAction?: () => void;
  /** 自动消失时间（毫秒），默认由 M3E 决定。 */
  duration?: number;
};

/**
 * 轻量提示。
 *
 * 使用 M3E 的全局 snackbar 服务：任意组件都可以调用，无需在组件树里挂载容器。
 * 适合"操作已生效"这类短暂反馈；需要用户决策的错误请用对话框或内联提示。
 */
export const notify = (message: string, options: NotifyOptions = {}): void => {
  const { action, onAction, duration } = options;

  if (action) {
    M3eSnackbar.open(message, action, { duration, actionCallback: onAction });
    return;
  }

  M3eSnackbar.open(message, { duration });
};
