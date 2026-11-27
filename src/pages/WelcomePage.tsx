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
import './WelcomePage.css';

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

/** 技术底座：logo 放进形状里，整块形状链到各自官网。 */
const STACK_LINKS = [
  {
    key: 'tauri',
    name: 'Tauri 2',
    href: 'https://v2.tauri.app/',
    shape: 'sunny',
    logo: '/logos/tauri.svg',
  },
  {
    key: 'react',
    name: 'React',
    href: 'https://react.dev/',
    shape: 'flower',
    logo: '/logos/react.svg',
  },
  {
    key: 'm3e',
    name: 'M3E',
    href: 'https://matraic.github.io/m3e',
    shape: '8-leaf-clover',
    logo: '/logos/m3e.png',
  },
] as const;

/**
 * 首页。
 *
 * 首屏只回答一个问题：这个项目适合拿来做什么。
 * 往下是三个入口、三条命令和一块运行环境信息。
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
    <div className='page'>
      <M3eCard className='home-hero' variant='filled'>
        <div slot='header' className='home-hero__head'>
          <p className='home-hero__eyebrow'>{t('home.eyebrow')}</p>
          <M3eHeading variant='display' size='small' level={1}>
            {APP_DISPLAY_NAME}
          </M3eHeading>
        </div>

        <div slot='content' className='home-hero__content'>
          <p className='home-hero__lead'>{t('home.lead')}</p>
          <M3eShape className='home-hero__blob' name='flower' aria-hidden='true'>
            <span className='home-hero__blob-content'>
              <M3eIcon name='auto_awesome_motion' />
            </span>
          </M3eShape>
        </div>

        <div slot='actions' className='home-hero__actions'>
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

      <section className='page__section'>
        <div className='home-section-head'>
          <M3eHeading variant='title' size='medium' level={2}>
            {t('home.stack.title')}
          </M3eHeading>
          <span className='hint'>{t('home.stack.hint')}</span>
        </div>

        <div className='home-stack'>
          {STACK_LINKS.map((link) => (
            <a
              key={link.key}
              className={`home-stack__link home-stack__link--${link.key}`}
              href={link.href}
              target='_blank'
              rel='noreferrer'
              aria-label={t('home.stack.open', { name: link.name })}
              onClick={(event): void => {
                event.preventDefault();
                void openExternal(link.href);
              }}
            >
              <M3eShape className='home-stack__shape' name={link.shape} aria-hidden='true'>
                <span className='home-stack__logo-wrap'>
                  <img className='home-stack__logo' src={link.logo} alt='' />
                </span>
              </M3eShape>
              <span className='home-stack__name'>{link.name}</span>
            </a>
          ))}
        </div>
      </section>

      <section className='page__section'>
        <div className='home-section-head'>
          <M3eHeading variant='title' size='medium' level={2}>
            {t('home.pages.title')}
          </M3eHeading>
          <span className='hint'>{t('home.pages.hint')}</span>
        </div>

        <div className='home-entries'>
          {ENTRIES.map((entry) => (
            <Link key={entry.to} to={entry.to} className='home-entry'>
              <M3eCard variant='filled' className='home-entry__card'>
                <div slot='header' className='home-entry__head'>
                  <span className='home-entry__icon'>
                    <M3eIcon name={entry.icon} aria-hidden='true' />
                  </span>
                  <M3eIcon
                    className='home-entry__chevron'
                    name='chevron_right'
                    aria-hidden='true'
                  />
                </div>
                <div slot='content' className='home-entry__body'>
                  <p className='home-entry__title'>{t(entry.titleKey)}</p>
                  <p className='home-entry__text'>{t(entry.textKey)}</p>
                </div>
              </M3eCard>
            </Link>
          ))}
        </div>
      </section>

      <section className='page__section'>
        <div className='home-section-head'>
          <M3eHeading variant='title' size='medium' level={2}>
            {t('home.run.title')}
          </M3eHeading>
          <span className='hint'>{t('home.run.hint')}</span>
        </div>

        <M3eList variant='segmented'>
          {COMMANDS.map((item, index) => (
            <M3eListItem key={item.command}>
              <span slot='leading' className='home-step'>
                {index + 1}
              </span>
              {t(item.labelKey)}
              <span slot='supporting-text' className='code'>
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

      <section className='page__section'>
        <div className='home-section-head'>
          <M3eHeading variant='title' size='medium' level={2}>
            {t('home.environment.title')}
          </M3eHeading>
          <span className='hint'>{t('home.environment.hint')}</span>
        </div>
        <RuntimeCard />
      </section>
    </div>
  );
};

export default WelcomePage;
