import { useMemo, useState, type JSX } from 'react';
import { M3eExpansionPanel } from '@m3e/react/expansion-panel';
import { M3eHeading } from '@m3e/react/heading';
import { M3eIcon } from '@m3e/react/icon';
import { M3eSearchBar } from '@m3e/react/search';
import GalleryItem from '@components/showcase/GalleryItem';
import { ACTION_ITEMS } from '@components/showcase/ShowcaseActions';
import { FEEDBACK_ITEMS } from '@components/showcase/ShowcaseFeedback';
import { INPUT_ITEMS } from '@components/showcase/ShowcaseForms';
import { NAVIGATION_ITEMS } from '@components/showcase/ShowcaseNavigation';
import { CONTENT_ITEMS } from '@components/showcase/ShowcaseSurfaces';

const CATEGORIES = [
  { title: '操作', subtitle: '按钮、菜单与更多', items: ACTION_ITEMS },
  { title: '输入与选择', subtitle: '表单、选择与控件', items: INPUT_ITEMS },
  { title: '导航', subtitle: '在页面之间找到路', items: NAVIGATION_ITEMS },
  { title: '内容与布局', subtitle: '组织你的内容', items: CONTENT_ITEMS },
  { title: '反馈与沟通', subtitle: '把状态告诉用户', items: FEEDBACK_ITEMS },
];

/**
 * 组件展示页。
 *
 * 与 M3E 官方组件总览同样的结构：标题 + 搜索框 + 按类别折叠的面板，
 * 每格里是一个可直接交互的组件。差别只有分类与名称用中文、不挂文档链接，
 * 因此名称后面没有箭头；搜索直接过滤本地列表。
 */
const ShowcasePage = (): JSX.Element => {
  const [query, setQuery] = useState('');
  const keyword = query.trim().toLowerCase();

  const categories = useMemo(
    () =>
      CATEGORIES.map((category) => ({
        ...category,
        items: category.items.filter(
          (item) => !keyword || item.name.toLowerCase().includes(keyword),
        ),
      })).filter((category) => category.items.length > 0),
    [keyword],
  );

  const matchCount = categories.reduce((count, category) => count + category.items.length, 0);

  return (
    <div className='page'>
      <header className='gallery-header'>
        <div className='gallery-header__copy'>
          <p className='gallery-eyebrow'>组件总览</p>
          <M3eHeading variant='display' size='small' level={1}>
            看看组件长什么样
          </M3eHeading>
        </div>
        <p className='gallery-header__note'>
          每个格子里都是能直接点、直接输入的真实组件；切换右上角的外观设置，配色、密度与动效会一起变化。
        </p>
      </header>

      <div className='gallery-search'>
        <M3eSearchBar clearable>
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
          {keyword
            ? matchCount > 0
              ? `找到 ${matchCount} 个组件`
              : '没有找到匹配的组件，换个关键词试试'
            : `共 ${matchCount} 个组件`}
        </p>
      </div>

      {categories.map((category) => (
        <M3eExpansionPanel key={category.title} className='gallery-category' open>
          <span slot='header' className='gallery-category-header'>
            <span>{category.title}</span>
            <span>{category.subtitle}</span>
          </span>
          <div className='gallery-grid'>
            {category.items.map((item) => (
              <GalleryItem key={item.name} name={item.name}>
                {item.demo}
              </GalleryItem>
            ))}
          </div>
        </M3eExpansionPanel>
      ))}

      {matchCount === 0 ? (
        <p className='gallery-empty demo-caption'>没有找到匹配的组件，换个关键词试试。</p>
      ) : null}
    </div>
  );
};

export default ShowcasePage;
