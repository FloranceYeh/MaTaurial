import { useState, type JSX } from 'react';
import { M3eExpansionPanel } from '@m3e/react/expansion-panel';
import {
  GALLERY_CATEGORIES,
  GalleryBottomSheet,
  matchesGalleryItem,
} from '@components/showcase/galleryData';
import { useI18n } from '@i18n/I18nProvider';

type GalleryProps = {
  /** 搜索关键词；为空时展示全部分类。 */
  query: string;
};

/**
 * 组件画廊。搜索时只切换 `hidden`，不卸载示例，避免自定义元素重建。
 */
const Gallery = ({ query }: GalleryProps): JSX.Element => {
  const { t } = useI18n();
  const keyword = query.trim().toLowerCase();
  const [openIds, setOpenIds] = useState<readonly string[]>(['actions']);

  // 搜索期间不响应用户折叠，清空后恢复原状态。
  const setCategoryOpen = (id: string, open: boolean): void => {
    if (keyword) return;
    setOpenIds((current) => {
      if (open) return current.includes(id) ? current : [...current, id];
      return current.filter((value) => value !== id);
    });
  };

  return (
    <>
      <section className='pt-0' aria-label={t('showcase.galleryAria')}>
        {GALLERY_CATEGORIES.map((category) => {
          const matchedCount = keyword
            ? category.items.filter((item) => matchesGalleryItem(item, keyword)).length
            : category.items.length;
          const isOpen = keyword ? matchedCount > 0 : openIds.includes(category.id);

          return (
            <M3eExpansionPanel
              key={category.id}
              className='border-0 border-t border-solid border-outline-variant [--m3e-expansion-header-collapsed-height:max(64px,6rem_-_8px)] [--m3e-expansion-header-expanded-height:max(64px,6rem_-_8px)] [--m3e-expansion-panel-content-padding:0] last:border-b [&[hidden]]:hidden'
              hidden={matchedCount === 0}
              open={isOpen}
              onOpened={(): void => setCategoryOpen(category.id, true)}
              onClosed={(): void => setCategoryOpen(category.id, false)}
            >
              <span
                slot='header'
                className='flex min-w-0 select-none flex-col items-start gap-1 whitespace-normal'
              >
                <span className='min-w-0 text-[1.125rem] font-semibold leading-[1.2] [overflow-wrap:anywhere]'>
                  {t(category.titleKey)}
                </span>
                <span className='text-[0.875rem] leading-[1.35] text-on-surface-variant max-[701px]:hidden'>
                  {t(category.descriptionKey)}
                </span>
              </span>
              <div className='@container grid grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))] gap-4 pt-2 pb-6'>
                {category.items.map((item) => (
                  <article
                    key={item.name}
                    className={`flex min-w-0 flex-col rounded-3xl border border-solid border-outline-variant bg-surface-container-lowest [&[hidden]]:hidden ${item.wide ? '@min-[496px]:col-span-2' : ''}`}
                    hidden={keyword !== '' && !matchesGalleryItem(item, keyword)}
                  >
                    {item.content}
                    <div className='box-border flex min-h-[calc(2.8em+36px)] flex-none select-none items-center gap-3 px-5 py-[18px] text-[0.95rem] leading-[1.4] font-semibold text-on-surface [overflow-wrap:anywhere]'>
                      {item.name}
                    </div>
                  </article>
                ))}
              </div>
            </M3eExpansionPanel>
          );
        })}
      </section>
      <GalleryBottomSheet />
    </>
  );
};

export default Gallery;
