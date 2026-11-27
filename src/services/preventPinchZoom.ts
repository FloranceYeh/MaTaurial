/**
 * 关闭移动端双指缩放：部分 WebView 会忽略 `user-scalable=no`。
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
