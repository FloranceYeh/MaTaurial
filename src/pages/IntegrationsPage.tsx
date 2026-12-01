import { useCallback, useState, type JSX } from 'react';
import { M3eButton } from '@m3e/react/button';
import { M3eCallout } from '@m3e/react/callout';
import { M3eFormField } from '@m3e/react/form-field';
import { M3eHeading } from '@m3e/react/heading';
import { M3eIcon } from '@m3e/react/icon';
import { M3eActionList, M3eListAction } from '@m3e/react/list';
import { M3eLoadingIndicator } from '@m3e/react/loading-indicator';
import { useI18n } from '@i18n/I18nProvider';
import type { MessageKey } from '@i18n';
import {
  browserAppInfo,
  getAppInfo,
  greet,
  isTauri,
  openExternal,
  type AppInfo,
} from '@services/TauriAPI';
import { useTauriApi } from '@services/useTauriApi';
import { APP_DISPLAY_NAME } from '@utils/constants';

const CAPABILITIES: ReadonlyArray<{ icon: string; titleKey: MessageKey; textKey: MessageKey }> = [
  {
    icon: 'api',
    titleKey: 'integrations.capability.rust.title',
    textKey: 'integrations.capability.rust.text',
  },
  {
    icon: 'link',
    titleKey: 'integrations.capability.opener.title',
    textKey: 'integrations.capability.opener.text',
  },
  {
    icon: 'computer',
    titleKey: 'integrations.capability.window.title',
    textKey: 'integrations.capability.window.text',
  },
  {
    icon: 'verified',
    titleKey: 'integrations.capability.permissions.title',
    textKey: 'integrations.capability.permissions.text',
  },
];

/**
 * Rust 桥接页：演示 greet 与 app_info，并说明浏览器预览的限制。
 */
const IntegrationsPage = (): JSX.Element => {
  const { language, t } = useI18n();
  const desktop = isTauri();
  const [name, setName] = useState(APP_DISPLAY_NAME);
  const [greeting, setGreeting] = useState<string | null>(null);
  const [greetError, setGreetError] = useState<string | null>(null);
  const [calling, setCalling] = useState(false);

  const loadAppInfo = useCallback(
    async (): Promise<AppInfo> => (desktop ? getAppInfo() : browserAppInfo()),
    [desktop],
  );
  // 占位信息含本地化文案，切语言时重新读取。
  const { data: info, loading, error } = useTauriApi(loadAppInfo, [desktop, language]);

  const errorText = (cause: unknown): string => {
    if (cause instanceof Error) return cause.message;
    if (typeof cause === 'string') return cause;
    return t('common.unknownError');
  };

  const callGreet = async (): Promise<void> => {
    setCalling(true);
    setGreetError(null);
    try {
      setGreeting(await greet(name, language));
    } catch (cause) {
      setGreeting(null);
      setGreetError(errorText(cause));
    } finally {
      setCalling(false);
    }
  };

  const rows = [
    {
      label: t('integrations.row.runtime'),
      value: t(desktop ? 'runtime.desktop' : 'runtime.browser'),
      icon: 'computer',
    },
    { label: t('integrations.row.app'), value: info?.name ?? '—', icon: 'layers' },
    { label: t('integrations.row.version'), value: info?.version ?? '—', icon: 'verified' },
    { label: t('integrations.row.tauri'), value: info?.tauriVersion ?? '—', icon: 'bolt' },
    {
      label: t('integrations.row.platform'),
      value: info ? `${info.os} / ${info.arch}` : '—',
      icon: 'public',
    },
  ];

  return (
    <div className='mx-auto flex w-full max-w-[1040px] flex-col gap-8 px-4 pt-6 pb-12 min-[840px]:px-6 min-[840px]:pt-8 min-[840px]:pb-14 filled-surfaces'>
      <header className='flex flex-col gap-3'>
        <M3eHeading variant='display' size='small' level={1}>
          {t('integrations.title')}
        </M3eHeading>
        <p className='m-0 max-w-[72ch] text-on-surface-variant'>{t('integrations.lead')}</p>
      </header>

      {desktop ? null : (
        <M3eCallout variant='surface' shape='rounded'>
          <M3eIcon slot='icon' name='science' aria-hidden='true' />
          <span slot='label'>{t('integrations.browserNote')}</span>
        </M3eCallout>
      )}

      <section className='flex flex-col gap-4'>
        <M3eHeading variant='headline' size='small' level={2}>
          {t('integrations.greet.title')}
        </M3eHeading>
        <p className='m-0 text-[0.8125rem] text-on-surface-variant'>
          {t('integrations.greet.hint')}
        </p>

        <form
          className='flex flex-wrap items-center gap-4'
          onSubmit={(event): void => {
            event.preventDefault();
            void callGreet();
          }}
        >
          <M3eFormField className='block [inline-size:min(100%,420px)]' variant='outlined'>
            <label slot='label' htmlFor='greet-name'>
              {t('integrations.greet.name')}
            </label>
            <input
              id='greet-name'
              value={name}
              onChange={(event): void => setName(event.target.value)}
              autoComplete='off'
            />
            <span slot='hint'>{t('integrations.greet.nameHint')}</span>
          </M3eFormField>

          <div className='flex flex-wrap items-center gap-2 pb-1 max-[421px]:w-full max-[421px]:[&_m3e-button]:flex-[1_1_100%]'>
            <M3eButton variant='filled' type='button' onClick={(): void => void callGreet()}>
              {t('integrations.greet.submit')}
            </M3eButton>
            <M3eButton
              variant='outlined'
              type='button'
              onClick={(): void => {
                void openExternal('https://example.com');
              }}
            >
              {t('integrations.greet.external')}
              <M3eIcon slot='trailing-icon' name='open_in_new' aria-hidden='true' />
            </M3eButton>
          </div>
        </form>

        {calling ? (
          <M3eLoadingIndicator variant='uncontained' aria-label={t('integrations.greet.loading')} />
        ) : null}

        {greeting ? (
          <M3eCallout variant='secondary' shape='rounded'>
            <M3eIcon slot='icon' name='check_circle' aria-hidden='true' />
            <span slot='label'>{greeting}</span>
          </M3eCallout>
        ) : null}

        {greetError ? (
          <M3eCallout variant='error' shape='rounded'>
            <M3eIcon slot='icon' name='warning' aria-hidden='true' />
            <span slot='label'>{t('integrations.greet.error', { error: greetError })}</span>
          </M3eCallout>
        ) : null}
      </section>

      <section className='flex flex-col gap-4'>
        <M3eHeading variant='headline' size='small' level={2}>
          {t('integrations.machine.title')}
        </M3eHeading>
        <p className='m-0 text-[0.8125rem] text-on-surface-variant'>
          {t('integrations.machine.hint')}
        </p>
        {loading ? (
          <M3eLoadingIndicator
            variant='uncontained'
            aria-label={t('integrations.machine.loading')}
          />
        ) : null}
        {error ? (
          <M3eCallout variant='error' shape='rounded'>
            <M3eIcon slot='icon' name='warning' aria-hidden='true' />
            <span slot='label'>{t('integrations.machine.error', { error })}</span>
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
      </section>

      <section className='flex flex-col gap-4'>
        <M3eHeading variant='headline' size='small' level={2}>
          {t('integrations.capabilities.title')}
        </M3eHeading>
        <M3eActionList variant='segmented'>
          {CAPABILITIES.map((item) => (
            <M3eListAction key={item.titleKey}>
              <M3eIcon slot='leading' name={item.icon} aria-hidden='true' />
              {t(item.titleKey)}
              <span slot='supporting-text'>{t(item.textKey)}</span>
            </M3eListAction>
          ))}
        </M3eActionList>
      </section>
    </div>
  );
};

export default IntegrationsPage;
