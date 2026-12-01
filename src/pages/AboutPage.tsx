import type { JSX } from 'react';
import { M3eCard } from '@m3e/react/card';
import { M3eHeading } from '@m3e/react/heading';
import { M3eIcon } from '@m3e/react/icon';
import { M3eActionList, M3eListAction } from '@m3e/react/list';
import { useI18n } from '@i18n/I18nProvider';
import type { MessageKey } from '@i18n';
import { isTauri } from '@services/TauriAPI';
import { APP_DISPLAY_NAME } from '@utils/constants';

const STACK: ReadonlyArray<{ icon: string; title: string; noteKey: MessageKey }> = [
  { icon: 'code', title: 'React 19', noteKey: 'about.stack.react' },
  { icon: 'palette', title: 'M3E 2.x', noteKey: 'about.stack.m3e' },
  { icon: 'layers', title: 'Tailwind CSS 4.3', noteKey: 'about.stack.tailwind' },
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
    <div className='mx-auto flex w-full max-w-260 flex-col gap-8 px-4 pt-6 pb-12 min-[840px]:px-6 min-[840px]:pt-8 min-[840px]:pb-14 filled-surfaces'>
      <header className='flex flex-col gap-3'>
        <M3eHeading variant='display' size='small' level={1}>
          {t('about.title')}
        </M3eHeading>
        <p className='m-0 max-w-[72ch] text-on-surface-variant'>{t('about.lead')}</p>
      </header>

      <section className='flex flex-col gap-4'>
        <M3eHeading variant='headline' size='small' level={2}>
          {t('about.stack.title')}
        </M3eHeading>
        <div className='grid grid-cols-[repeat(auto-fill,minmax(min(100%,260px),1fr))] gap-4'>
          {STACK.map((item) => (
            <M3eCard key={item.title} variant='filled'>
              <div slot='header' className='flex select-none items-center gap-2'>
                <M3eIcon name={item.icon} aria-hidden='true' className='text-primary' />
                <M3eHeading variant='title' size='small'>
                  {item.title}
                </M3eHeading>
              </div>
              <p slot='content' className='m-0 text-[0.8125rem] text-on-surface-variant'>
                {t(item.noteKey)}
              </p>
            </M3eCard>
          ))}
        </div>
      </section>

      <section className='flex flex-col gap-4'>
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

      <section className='flex flex-col gap-4'>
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
