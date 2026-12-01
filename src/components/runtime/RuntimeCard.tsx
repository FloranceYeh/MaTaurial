import { useCallback, type JSX } from 'react';
import { M3eButton } from '@m3e/react/button';
import { M3eCallout } from '@m3e/react/callout';
import { M3eDivider } from '@m3e/react/divider';
import { M3eIcon } from '@m3e/react/icon';
import { M3eIconButton } from '@m3e/react/icon-button';
import { M3eActionList, M3eListAction } from '@m3e/react/list';
import { M3eLinearProgressIndicator } from '@m3e/react/progress-indicator';
import { useI18n } from '@i18n/I18nProvider';
import { browserAppInfo, getAppInfo, isTauri, type AppInfo } from '@services/TauriAPI';
import { useTauriApi } from '@services/useTauriApi';

/**
 * 运行环境卡片，演示 useTauriApi 的加载、失败与刷新。
 */
const RuntimeCard = (): JSX.Element => {
  const { language, t } = useI18n();
  const desktop = isTauri();

  const loadAppInfo = useCallback(
    async (): Promise<AppInfo> => (desktop ? getAppInfo() : browserAppInfo()),
    [desktop],
  );

  // 占位信息含本地化文案，切语言时重新读取。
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
    <div className='flex flex-col gap-4 rounded-3xl bg-surface-container-low p-5'>
      <div className='flex items-start justify-between gap-4'>
        <div>
          <p className='m-0 select-none text-[1rem] font-semibold'>{t('runtime.title')}</p>
          <p className='m-0 mt-0.5 text-[0.8125rem] text-on-surface-variant'>{t('runtime.hint')}</p>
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

      <M3eActionList variant='segmented'>
        {rows.map((row) => (
          <M3eListAction key={row.label}>
            <M3eIcon slot='leading' name={row.icon} aria-hidden='true' />
            {row.label}
            <span slot='trailing'>{row.value}</span>
          </M3eListAction>
        ))}
      </M3eActionList>

      {desktop ? null : (
        <>
          <M3eDivider />
          <M3eCallout variant='surface' shape='rounded'>
            <M3eIcon slot='icon' name='science' aria-hidden='true' />
            <span slot='label'>{t('runtime.browserNote')}</span>
          </M3eCallout>
        </>
      )}

      <div className='flex justify-end'>
        <M3eButton variant='text' type='button' onClick={reload} disabled={loading}>
          {t('runtime.reload')}
        </M3eButton>
      </div>
    </div>
  );
};

export default RuntimeCard;
