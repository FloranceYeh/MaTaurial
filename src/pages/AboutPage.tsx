import type { JSX } from 'react';
import { M3eCard } from '@m3e/react/card';
import { M3eHeading } from '@m3e/react/heading';
import { M3eIcon } from '@m3e/react/icon';
import { M3eActionList, M3eListAction } from '@m3e/react/list';
import { useI18n } from '@i18n/I18nProvider';
import type { MessageKey } from '@i18n';
import { isTauri } from '@services/TauriAPI';
import { APP_DISPLAY_NAME } from '@utils/constants';
import './AboutPage.css';

const STACK: ReadonlyArray<{ icon: string; title: string; noteKey: MessageKey }> = [
  { icon: 'code', title: 'React 19', noteKey: 'about.stack.react' },
  { icon: 'palette', title: 'M3E 2.x', noteKey: 'about.stack.m3e' },
  { icon: 'terminal', title: 'Tauri 2', noteKey: 'about.stack.tauri' },
  { icon: 'bolt', title: 'Vite 8', noteKey: 'about.stack.vite' },
  { icon: 'verified', title: 'TypeScript 6', noteKey: 'about.stack.typescript' },
  { icon: 'format_paint', title: 'Prettier 3', noteKey: 'about.stack.prettier' },
];

const PRINCIPLES: ReadonlyArray<{ icon: string; titleKey: MessageKey; textKey: MessageKey }> = [
  {
    icon: 'palette',
    titleKey: 'about.principle.color.title',
    textKey: 'about.principle.color.text',
  },
  {
    icon: 'layers',
    titleKey: 'about.principle.navigation.title',
    textKey: 'about.principle.navigation.text',
  },
  {
    icon: 'verified',
    titleKey: 'about.principle.accessibility.title',
    textKey: 'about.principle.accessibility.text',
  },
];

/**
 * 关于页：技术栈、原则与构建信息。
 */
const AboutPage = (): JSX.Element => {
  const { t } = useI18n();
  const desktop = isTauri();

  return (
    <div className='page'>
      <header className='about-header'>
        <M3eHeading variant='display' size='small' level={1}>
          {t('about.title')}
        </M3eHeading>
        <p className='page__lead'>{t('about.lead')}</p>
      </header>

      <section className='page__section'>
        <M3eHeading variant='headline' size='small' level={2}>
          {t('about.stack.title')}
        </M3eHeading>
        <div className='card-grid'>
          {STACK.map((item) => (
            <M3eCard key={item.title} variant='filled'>
              <div slot='header' className='about-card__header'>
                <M3eIcon name={item.icon} aria-hidden='true' className='about-card__icon' />
                <M3eHeading variant='title' size='small'>
                  {item.title}
                </M3eHeading>
              </div>
              <p slot='content' className='hint'>
                {t(item.noteKey)}
              </p>
            </M3eCard>
          ))}
        </div>
      </section>

      <section className='page__section'>
        <M3eHeading variant='headline' size='small' level={2}>
          {t('about.principles.title')}
        </M3eHeading>
        <M3eActionList variant='segmented'>
          {PRINCIPLES.map((item) => (
            <M3eListAction key={item.titleKey}>
              <M3eIcon slot='leading' name={item.icon} aria-hidden='true' />
              {t(item.titleKey)}
              <span slot='supporting-text'>{t(item.textKey)}</span>
            </M3eListAction>
          ))}
        </M3eActionList>
      </section>

      <section className='page__section'>
        <M3eHeading variant='headline' size='small' level={2}>
          {t('about.build.title')}
        </M3eHeading>
        <M3eActionList variant='segmented'>
          <M3eListAction>
            <M3eIcon slot='leading' name='layers' aria-hidden='true' />
            {t('about.build.app')}
            <span slot='trailing'>{APP_DISPLAY_NAME}</span>
          </M3eListAction>
          <M3eListAction>
            <M3eIcon slot='leading' name='verified' aria-hidden='true' />
            {t('about.build.version')}
            <span slot='trailing'>{__APP_VERSION__}</span>
          </M3eListAction>
          <M3eListAction>
            <M3eIcon slot='leading' name='computer' aria-hidden='true' />
            {t('about.build.runtime')}
            <span slot='trailing'>{t(desktop ? 'runtime.desktop' : 'runtime.browser')}</span>
          </M3eListAction>
        </M3eActionList>
      </section>
    </div>
  );
};

export default AboutPage;
