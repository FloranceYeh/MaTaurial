import { useMemo, useState, type JSX } from 'react';
import { M3eHeading } from '@m3e/react/heading';
import { M3eIcon } from '@m3e/react/icon';
import { M3eSearchBar } from '@m3e/react/search';
import Gallery from '@components/showcase/Gallery';
import { countMatches, GALLERY_ITEM_COUNT } from '@components/showcase/galleryData';
import { useI18n } from '@i18n/I18nProvider';

/**
 * 组件展示页：标题、搜索与按类别折叠的示例。
 */
const ShowcasePage = (): JSX.Element => {
  const { t } = useI18n();
  const [query, setQuery] = useState('');
  const matched = useMemo(() => countMatches(query), [query]);
  const searching = query.trim() !== '';

  const status = searching
    ? matched > 0
      ? t(matched === 1 ? 'showcase.match.one' : 'showcase.match.other', { count: matched })
      : t('showcase.empty', { query: query.trim() })
    : t('showcase.total', { count: GALLERY_ITEM_COUNT });

  return (
    <div className='mx-auto flex w-full max-w-[1040px] flex-col gap-8 px-4 pt-6 pb-12 min-[840px]:px-6 min-[840px]:pt-8 min-[840px]:pb-14'>
      <header className='flex flex-col gap-3'>
        <p className='m-0 select-none text-[0.75rem] font-bold tracking-[0.12em] text-primary'>
          {t('showcase.eyebrow')}
        </p>
        <M3eHeading variant='display' size='small' level={1}>
          {t('showcase.title')}
        </M3eHeading>
        <p className='m-0 max-w-[72ch] text-on-surface-variant'>{t('showcase.lead')}</p>
      </header>

      <div className='mt-2 mb-6 max-w-[480px] [&_m3e-search-bar]:block [&_m3e-search-bar]:w-full'>
        <M3eSearchBar clearable onClear={(): void => setQuery('')}>
          <M3eIcon slot='leading' name='search' aria-hidden='true' />
          <input
            slot='input'
            aria-label={t('showcase.search')}
            placeholder={t('showcase.search')}
            value={query}
            onChange={(event): void => setQuery(event.target.value)}
          />
        </M3eSearchBar>
        <p
          className='m-0 mt-3 text-[0.875rem] leading-[1.5] text-on-surface-variant'
          role='status'
          aria-live='polite'
        >
          {status}
        </p>
      </div>

      <Gallery query={query} />
    </div>
  );
};

export default ShowcasePage;
