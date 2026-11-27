import { useMemo, useState, type JSX } from 'react';
import { M3eHeading } from '@m3e/react/heading';
import { M3eIcon } from '@m3e/react/icon';
import { M3eSearchBar } from '@m3e/react/search';
import Gallery from '@components/showcase/Gallery';
import { countMatches, GALLERY_ITEM_COUNT } from '@components/showcase/galleryData';
import { useI18n } from '@i18n/I18nProvider';
import './ShowcasePage.css';

/**
 * 组件展示页。
 *
 * 结构对齐 M3E 官方组件总览的组件画廊：标题说明 → 搜索 → 按类别折叠的示例网格。
 * 示例本身用 @m3e/react 包装组件书写，组件名只作为纯文本标签，不挂外部文档链接。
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
    <div className='page showcase-page'>
      <header className='showcase-header'>
        <p className='showcase-eyebrow'>{t('showcase.eyebrow')}</p>
        <M3eHeading variant='display' size='small' level={1}>
          {t('showcase.title')}
        </M3eHeading>
        <p className='page__lead'>{t('showcase.lead')}</p>
      </header>

      <div className='gallery-search'>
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
        <p className='gallery-search-status' role='status' aria-live='polite'>
          {status}
        </p>
      </div>

      <Gallery query={query} />
    </div>
  );
};

export default ShowcasePage;
