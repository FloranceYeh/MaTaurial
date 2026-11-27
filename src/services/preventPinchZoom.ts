/**
 * 关闭移动端的双指捏合缩放。
 *
 * viewport 的 `user-scalable=no` 在部分 WebView / iOS Safari 上会被忽略，
 * 这里再拦一层 Safari 的 gesture 事件与多指 touchmove，单指滚动不受影响。
 */
export const disablePinchZoom = (): void => {
  const prevent = (event: Event): void => {
    event.preventDefault();
  };

  for (const type of ['gesturestart', 'gesturechange', 'gestureend']) {
    document.addEventListener(type, prevent, { passive: false });
  }

  document.addEventListener(
    'touchmove',
    (event: TouchEvent): void => {
      if (event.touches.length > 1) event.preventDefault();
    },
    { passive: false },
  );
};
