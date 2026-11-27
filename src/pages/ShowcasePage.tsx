import { useMemo, useState, type JSX } from 'react';
import { M3eHeading } from '@m3e/react/heading';
import { M3eIcon } from '@m3e/react/icon';
import { M3eSearchBar } from '@m3e/react/search';
import Gallery from '@components/showcase/Gallery';
import { countMatches, GALLERY_ITEM_COUNT } from '@components/showcase/galleryData';
import './ShowcasePage.css';

/**
 * 组件展示页。
 *
 * 结构对齐 M3E 官方组件总览的组件画廊：标题说明 → 搜索 → 按类别折叠的示例网格。
 * 示例本身用 @m3e/react 包装组件书写，组件名只作为纯文本标签，不挂外部文档链接。
 */
const ShowcasePage = (): JSX.Element => {
  const [query, setQuery] = useState('');
  const matched = useMemo(() => countMatches(query), [query]);
  const searching = query.trim() !== '';

  return (
    <div className='page showcase-page'>
      <header className='showcase-header'>
        <p className='showcase-eyebrow'>组件总览</p>
        <M3eHeading variant='display' size='small' level={1}>
          组件展示
        </M3eHeading>
        <p className='page__lead'>
          模板内置的 M3E 组件都在这里跑起来了：按类别展开，需要横向空间的示例占两列。
          用搜索框按名称或中文关键词过滤；右上角的外观设置会同时改变配色、密度与动效。
        </p>
      </header>

      <div className='gallery-search'>
        <M3eSearchBar clearable onClear={(): void => setQuery('')}>
          <M3eIcon slot='leading' name='search' aria-hidden='true' />
          <input
            slot='input'
            aria-label='搜索组件'
            placeholder='搜索组件'
            value={query}
            onChange={(event): void => setQuery(event.target.value)}
          />
        </M3eSearchBar>
        <p className='gallery-search-status' role='status' aria-live='polite'>
          {searching
            ? matched > 0
              ? `找到 ${matched} 个组件`
              : '没有找到匹配的组件，换个关键词试试'
            : `共 ${GALLERY_ITEM_COUNT} 个组件`}
        </p>
      </div>

      <Gallery query={query} />
    </div>
  );
};

export default ShowcasePage;
