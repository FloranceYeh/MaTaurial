import { useCallback, type JSX } from 'react';
import { M3eButton } from '@m3e/react/button';
import { M3eCallout } from '@m3e/react/callout';
import { M3eDivider } from '@m3e/react/divider';
import { M3eIcon } from '@m3e/react/icon';
import { M3eIconButton } from '@m3e/react/icon-button';
import { M3eLinearProgressIndicator } from '@m3e/react/progress-indicator';
import { getAppInfo, isTauri, type AppInfo } from '@services/TauriAPI';
import { useTauriApi } from '@services/useTauriApi';
import './RuntimeCard.css';

/** 浏览器预览时的占位信息，保证页面在没有 Tauri 宿主时也能讲清楚状态。 */
const browserFallback = (): AppInfo => ({
  name: __APP_NAME__,
  version: __APP_VERSION__,
  tauriVersion: '—',
  os: '浏览器预览',
  arch: '—',
});

const describeRuntime = (desktop: boolean): string =>
  desktop ? 'Tauri 桌面端（Rust 运行时可用）' : '浏览器预览（Tauri 命令不可用）';

/**
 * 运行环境卡片。
 *
 * 演示 `useTauriApi` 的用法：加载中显示进度条、失败时用 callout 说明原因、
 * 成功时以列表形式展示 Rust 端返回的应用与平台信息。
 */
const RuntimeCard = (): JSX.Element => {
  const desktop = isTauri();

  const loadAppInfo = useCallback(
    async (): Promise<AppInfo> => (desktop ? getAppInfo() : browserFallback()),
    [desktop],
  );

  const { data, error, loading, reload } = useTauriApi(loadAppInfo, [desktop]);

  const rows: ReadonlyArray<{ label: string; value: string; icon: string }> = [
    { label: '运行环境', value: describeRuntime(desktop), icon: 'computer' },
    { label: '应用名称', value: data?.name ?? '—', icon: 'layers' },
    { label: '应用版本', value: data?.version ?? '—', icon: 'verified' },
    { label: 'Tauri 版本', value: data?.tauriVersion ?? '—', icon: 'bolt' },
    { label: '操作系统', value: data?.os ?? '—', icon: 'public' },
    { label: 'CPU 架构', value: data?.arch ?? '—', icon: 'memory' },
  ];

  return (
    <div className='runtime-card'>
      <div className='runtime-card__head'>
        <div>
          <p className='runtime-card__title'>运行时信息</p>
          <p className='runtime-card__hint muted'>
            数据来自 Rust 命令 <code>app_info</code>，失败时可重试。
          </p>
        </div>
        <M3eIconButton aria-label='刷新运行时信息' onClick={reload} disabled={loading}>
          <M3eIcon name='refresh' aria-hidden='true' />
        </M3eIconButton>
      </div>

      {loading ? (
        <M3eLinearProgressIndicator mode='indeterminate' aria-label='正在读取运行时信息' />
      ) : null}

      {error ? (
        <M3eCallout variant='error' shape='rounded'>
          <M3eIcon slot='icon' name='warning' aria-hidden='true' />
          <span slot='label'>读取失败：{error}</span>
        </M3eCallout>
      ) : null}

      <dl className='runtime-card__list'>
        {rows.map((row) => (
          <div key={row.label} className='runtime-card__row'>
            <dt className='runtime-card__label'>
              <M3eIcon name={row.icon} aria-hidden='true' />
              {row.label}
            </dt>
            <dd className='runtime-card__value'>{row.value}</dd>
          </div>
        ))}
      </dl>

      {desktop ? null : (
        <>
          <M3eDivider />
          <M3eCallout variant='surface' shape='rounded'>
            <M3eIcon slot='icon' name='science' aria-hidden='true' />
            <span slot='label'>
              当前是浏览器预览。运行 <code>pnpm tauri:dev</code> 才会启动 Rust 宿主。
            </span>
          </M3eCallout>
        </>
      )}

      <div className='runtime-card__actions'>
        <M3eButton variant='text' type='button' onClick={reload} disabled={loading}>
          重新读取
        </M3eButton>
      </div>
    </div>
  );
};

export default RuntimeCard;
