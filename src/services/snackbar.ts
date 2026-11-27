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
 * 全局轻提示。适合短暂反馈；需要用户决策时改用对话框或内联提示。
 */
export const notify = (message: string, options: NotifyOptions = {}): void => {
  const { action, onAction, duration } = options;

  if (action) {
    M3eSnackbar.open(message, action, { duration, actionCallback: onAction });
    return;
  }

  M3eSnackbar.open(message, { duration });
};
