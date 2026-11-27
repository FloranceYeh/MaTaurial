import { useCallback, useEffect, useRef, useState, type DependencyList } from 'react';
import { translate } from '@i18n';

/** 一次异步调用的状态。 */
export type AsyncState<T> = {
  data: T | null;
  error: string | null;
  loading: boolean;
};

const toMessage = (cause: unknown): string => {
  if (cause instanceof Error) return cause.message;
  if (typeof cause === 'string') return cause;
  return translate('common.unknownError');
};

/**
 * 执行一个异步的 Tauri 调用，并暴露 loading / error / reload。
 *
 * 与直接 `useEffect` 手写相比，这里额外处理了两件事：
 * 组件卸载后不再 setState；`loader` 每次渲染变化不会重复请求，
 * 只有 `deps` 或手动 `reload()` 时才重新执行。
 */
export const useTauriApi = <T>(
  loader: () => Promise<T>,
  deps: DependencyList = [],
): AsyncState<T> & { reload: () => void } => {
  const loaderRef = useRef(loader);
  loaderRef.current = loader;

  const [state, setState] = useState<AsyncState<T>>({ data: null, error: null, loading: true });
  const [nonce, setNonce] = useState(0);

  useEffect(() => {
    let active = true;
    setState((previous) => ({ ...previous, loading: true, error: null }));

    loaderRef.current().then(
      (data) => {
        if (active) setState({ data, error: null, loading: false });
      },
      (cause: unknown) => {
        if (active) setState({ data: null, error: toMessage(cause), loading: false });
      },
    );

    return (): void => {
      active = false;
    };
    // 依赖由调用方声明，等价于 useEffect 的依赖数组
  }, [...deps, nonce]);

  const reload = useCallback((): void => setNonce((value) => value + 1), []);

  return { ...state, reload };
};
