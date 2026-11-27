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
 * 执行一次异步 Tauri 调用，提供 loading / error / reload。`loader` 变化不会重复请求，
 * 只在 deps 或 reload 时重跑。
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
