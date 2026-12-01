import type { JSX } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { M3eButton } from '@m3e/react/button';
import { M3eCard } from '@m3e/react/card';
import { M3eHeading } from '@m3e/react/heading';
import { M3eIcon } from '@m3e/react/icon';
import { M3eIconButton } from '@m3e/react/icon-button';
import { M3eList, M3eListItem } from '@m3e/react/list';
import { M3eShape } from '@m3e/react/shape';
import RuntimeCard from '@components/runtime/RuntimeCard';
import { useI18n } from '@i18n/I18nProvider';
import type { MessageKey } from '@i18n';
import { openExternal } from '@services/TauriAPI';
import { notify } from '@services/snackbar';
import { APP_DISPLAY_NAME } from '@utils/constants';
import { RouteName } from '@utils/RouteName';

const ENTRIES: ReadonlyArray<{
  to: string;
  icon: string;
  titleKey: MessageKey;
  textKey: MessageKey;
}> = [
  {
    to: RouteName.SHOWCASE,
    icon: 'widgets',
    titleKey: 'home.entry.showcase.title',
    textKey: 'home.entry.showcase.text',
  },
  {
    to: RouteName.INTEGRATIONS,
    icon: 'extension',
    titleKey: 'home.entry.integrations.title',
    textKey: 'home.entry.integrations.text',
  },
  {
    to: RouteName.ABOUT,
    icon: 'info',
    titleKey: 'home.entry.about.title',
    textKey: 'home.entry.about.text',
  },
];

const COMMANDS: ReadonlyArray<{ labelKey: MessageKey; command: string }> = [
  { labelKey: 'home.command.install', command: 'pnpm install' },
  { labelKey: 'home.command.dev', command: 'pnpm dev' },
  { labelKey: 'home.command.desktop', command: 'pnpm tauri:dev' },
];

/** 技术栈入口：logo 放在形状里，整块链到官网。 */
const STACK_LINKS = [
  {
    key: 'tauri',
    shapeClassName: '[--m3e-shape-container-color:var(--md-sys-color-tertiary-container)]',
    name: 'Tauri 2',
    href: 'https://v2.tauri.app/',
    shape: 'sunny',
    logo: '/logos/tauri.svg',
  },
  {
    key: 'react',
    shapeClassName: '[--m3e-shape-container-color:var(--md-sys-color-primary-container)]',
    name: 'React',
    href: 'https://react.dev/',
    shape: 'flower',
    logo: '/logos/react.svg',
  },
  {
    key: 'm3e',
    shapeClassName:
      '[--m3e-shape-container-color:var(--md-sys-color-surface-dim)] dark:[--m3e-shape-container-color:var(--md-sys-color-inverse-surface)]',
    name: 'M3E',
    href: 'https://matraic.github.io/m3e',
    shape: '8-leaf-clover',
    logo: '/logos/m3e.png',
  },
  {
    key: 'tailwind',
    shapeClassName: '[--m3e-shape-container-color:var(--md-sys-color-secondary-container)]',
    name: 'Tailwind CSS',
    href: 'https://tailwindcss.com/',
    shape: 'flower',
    logo: '/logos/tailwindcss.png',
  },
] as const;

/**
 * 首页：简介、技术栈、页面入口、启动命令与运行环境。
 */
const WelcomePage = (): JSX.Element => {
  const navigate = useNavigate();
  const { t } = useI18n();

  const copyCommand = async (command: string): Promise<void> => {
    try {
      await navigator.clipboard.writeText(command);
      notify(t('home.command.copied', { command }));
    } catch {
      notify(t('home.command.clipboardError'));
    }
  };

  return (
    <div className='mx-auto flex w-full max-w-260 flex-col gap-8 px-4 pt-6 pb-12 min-[840px]:px-6 min-[840px]:pt-8 min-[840px]:pb-14 filled-surfaces'>
      <M3eCard className='p-1' variant='filled'>
        <div slot='header' className='flex w-full flex-col items-start gap-2 text-start'>
          <p className='m-0 select-none text-[0.75rem] font-medium tracking-[0.06em] text-primary uppercase'>
            {t('home.eyebrow')}
          </p>
          <M3eHeading variant='display' size='small' level={1}>
            {APP_DISPLAY_NAME}
          </M3eHeading>
        </div>

        <div slot='content' className='flex w-full items-center justify-between gap-6 text-start'>
          <p className='m-0 max-w-[46ch] text-[0.9375rem] leading-[1.7] text-on-surface-variant'>
            {t('home.lead')}
          </p>
          <M3eShape
            className='flex-none rotate-[-8deg] text-on-primary [--m3e-shape-size:120px] [--m3e-shape-container-color:var(--md-sys-color-primary)] max-[720px]:hidden'
            name='flower'
            aria-hidden='true'
          >
            <span className='grid h-full w-full place-items-center text-[36px]'>
              <M3eIcon name='auto_awesome_motion' />
            </span>
          </M3eShape>
        </div>

        <div
          slot='actions'
          className='flex w-full flex-wrap justify-start gap-2 max-[421px]:flex-col max-[421px]:items-stretch max-[421px]:[&_m3e-button]:w-full'
        >
          <M3eButton
            variant='filled'
            type='button'
            onClick={(): void => {
              void navigate(RouteName.SHOWCASE);
            }}
          >
            <M3eIcon slot='icon' name='widgets' aria-hidden='true' />
            {t('home.cta.showcase')}
          </M3eButton>
          <M3eButton
            variant='text'
            type='button'
            onClick={(): void => {
              void navigate(RouteName.INTEGRATIONS);
            }}
          >
            {t('home.cta.integrations')}
            <M3eIcon slot='trailing-icon' name='chevron_right' aria-hidden='true' />
          </M3eButton>
        </div>
      </M3eCard>

      <section className='flex flex-col gap-4'>
        <div className='flex select-none flex-wrap items-baseline justify-between gap-x-4 gap-y-1'>
          <M3eHeading variant='title' size='medium' level={2}>
            {t('home.stack.title')}
          </M3eHeading>
        </div>

        <div className='grid grid-cols-2 place-items-center gap-y-2 sm:grid-cols-4'>
          {STACK_LINKS.map((link) => (
            <a
              key={link.key}
              className='group inline-flex flex-col items-center gap-2.5 rounded-[28px] p-1.5 text-on-surface no-underline focus-visible:outline-solid focus-visible:outline-3 focus-visible:outline-primary focus-visible:outline-offset-3'
              href={link.href}
              target='_blank'
              rel='noreferrer'
              aria-label={t('home.stack.open', { name: link.name })}
              onClick={(event): void => {
                event.preventDefault();
                void openExternal(link.href);
              }}
            >
              <M3eShape
                className={`[--m3e-shape-size:84px] transition-transform duration-200 ease-[cubic-bezier(0.2,0,0,1)] group-hover:transform-[translateY(-3px)_rotate(-5deg)] group-focus-visible:transform-[translateY(-3px)_rotate(-5deg)] motion-reduce:group-hover:transform-none motion-reduce:group-focus-visible:transform-none ${link.shapeClassName}`}
                name={link.shape}
                aria-hidden='true'
              >
                <span className='grid h-full w-full place-items-center'>
                  <img className='block h-8 w-8 object-contain' src={link.logo} alt='' />
                </span>
              </M3eShape>
              <span className='text-[0.875rem] font-medium'>{link.name}</span>
            </a>
          ))}
        </div>
      </section>

      <section className='flex flex-col gap-4'>
        <div className='flex select-none flex-wrap items-baseline justify-between gap-x-4 gap-y-1'>
          <M3eHeading variant='title' size='medium' level={2}>
            {t('home.pages.title')}
          </M3eHeading>
        </div>

        <div className='grid grid-cols-[repeat(auto-fill,minmax(min(100%,220px),1fr))] gap-4'>
          {ENTRIES.map((entry) => (
            <Link
              key={entry.to}
              to={entry.to}
              className='block rounded-3xl text-inherit no-underline focus-visible:outline-solid focus-visible:outline-3 focus-visible:outline-primary focus-visible:outline-offset-3'
            >
              <M3eCard variant='filled' className='h-full'>
                <div slot='header' className='flex items-center justify-between gap-3'>
                  <span className='inline-flex h-11 w-11 items-center justify-center rounded-[14px] bg-secondary-container text-on-secondary-container'>
                    <M3eIcon name={entry.icon} aria-hidden='true' />
                  </span>
                  <M3eIcon
                    className='text-on-surface-variant'
                    name='chevron_right'
                    aria-hidden='true'
                  />
                </div>
                <div slot='content' className='flex flex-col gap-1 text-start'>
                  <p className='m-0 select-none text-[1rem] font-semibold text-on-surface'>
                    {t(entry.titleKey)}
                  </p>
                  <p className='m-0 text-[0.8125rem] leading-normal text-on-surface-variant'>
                    {t(entry.textKey)}
                  </p>
                </div>
              </M3eCard>
            </Link>
          ))}
        </div>
      </section>

      <section className='flex flex-col gap-4'>
        <div className='flex select-none flex-wrap items-baseline justify-between gap-x-4 gap-y-1'>
          <M3eHeading variant='title' size='medium' level={2}>
            {t('home.run.title')}
          </M3eHeading>
        </div>

        <M3eList variant='segmented'>
          {COMMANDS.map((item, index) => (
            <M3eListItem key={item.command}>
              <span
                slot='leading'
                className='inline-flex h-6 w-6 items-center justify-center rounded-full bg-secondary-container text-[0.75rem] font-semibold text-on-secondary-container'
              >
                {index + 1}
              </span>
              {t(item.labelKey)}
              <span slot='supporting-text' className='font-mono text-[13px]'>
                {item.command}
              </span>
              <M3eIconButton
                slot='trailing'
                aria-label={t('home.command.copy', { command: item.command })}
                onClick={(): void => {
                  void copyCommand(item.command);
                }}
              >
                <M3eIcon name='content_copy' aria-hidden='true' />
              </M3eIconButton>
            </M3eListItem>
          ))}
        </M3eList>
      </section>

      <section className='flex flex-col gap-4'>
        <div className='flex select-none flex-wrap items-baseline justify-between gap-x-4 gap-y-1'>
          <M3eHeading variant='title' size='medium' level={2}>
            {t('home.environment.title')}
          </M3eHeading>
        </div>
        <RuntimeCard />
      </section>
    </div>
  );
};

export default WelcomePage;
