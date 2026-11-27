import { useCallback, type JSX } from 'react';
import { M3eButton } from '@m3e/react/button';
import { M3eCallout } from '@m3e/react/callout';
import { M3eDivider } from '@m3e/react/divider';
import { M3eIcon } from '@m3e/react/icon';
import { M3eIconButton } from '@m3e/react/icon-button';
import { M3eLinearProgressIndicator } from '@m3e/react/progress-indicator';
import { useI18n } from '@i18n/I18nProvider';
import { browserAppInfo, getAppInfo, isTauri, type AppInfo } from '@services/TauriAPI';
import { useTauriApi } from '@services/useTauriApi';
import './RuntimeCard.css';

/**
 * 运行环境卡片。
 *
 * 演示 `useTauriApi` 的用法：加载中显示进度条、失败时用 callout 说明原因、
 * 成功时以列表形式展示 Rust 端返回的应用与平台信息。
 */
const RuntimeCard = (): JSX.Element => {
  const { language, t } = useI18n();
  const desktop = isTauri();

  const loadAppInfo = useCallback(
    async (): Promise<AppInfo> => (desktop ? getAppInfo() : browserAppInfo()),
    [desktop],
  );

  // 浏览器占位信息里包含语言相关的文案，切换语言时重新取一次。
  const { data, error, loading, reload } = useTauriApi(loadAppInfo, [desktop, language]);

  const rows: ReadonlyArray<{ label: string; value: string; icon: string }> = [
    {
      label: t('runtime.row.runtime'),
      value: t(desktop ? 'runtime.desktop' : 'runtime.browser'),
      icon: 'computer',
    },
    { label: t('runtime.row.app'), value: data?.name ?? '—', icon: 'layers' },
    { label: t('runtime.row.version'), value: data?.version ?? '—', icon: 'verified' },
    { label: t('runtime.row.tauri'), value: data?.tauriVersion ?? '—', icon: 'bolt' },
    { label: t('runtime.row.system'), value: data?.os ?? '—', icon: 'public' },
    { label: t('runtime.row.architecture'), value: data?.arch ?? '—', icon: 'memory' },
  ];

  return (
    <div className='runtime-card'>
      <div className='runtime-card__head'>
        <div>
          <p className='runtime-card__title'>{t('runtime.title')}</p>
          <p className='runtime-card__hint muted'>{t('runtime.hint')}</p>
        </div>
        <M3eIconButton aria-label={t('runtime.refresh')} onClick={reload} disabled={loading}>
          <M3eIcon name='refresh' aria-hidden='true' />
        </M3eIconButton>
      </div>

      {loading ? (
        <M3eLinearProgressIndicator mode='indeterminate' aria-label={t('runtime.loading')} />
      ) : null}

      {error ? (
        <M3eCallout variant='error' shape='rounded'>
          <M3eIcon slot='icon' name='warning' aria-hidden='true' />
          <span slot='label'>{t('runtime.error', { error })}</span>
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
            <span slot='label'>{t('runtime.browserNote')}</span>
          </M3eCallout>
        </>
      )}

      <div className='runtime-card__actions'>
        <M3eButton variant='text' type='button' onClick={reload} disabled={loading}>
          {t('runtime.reload')}
        </M3eButton>
      </div>
    </div>
  );
};

export default RuntimeCard;
