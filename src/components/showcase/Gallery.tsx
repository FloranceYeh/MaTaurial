import { useState, type JSX } from 'react';
import { M3eExpansionPanel } from '@m3e/react/expansion-panel';
import {
  GALLERY_CATEGORIES,
  GalleryBottomSheet,
  matchesGalleryItem,
} from '@components/showcase/galleryData';
import { useI18n } from '@i18n/I18nProvider';
import '@components/showcase/gallery.css';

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
      <section className='component-gallery' aria-label={t('showcase.galleryAria')}>
        {GALLERY_CATEGORIES.map((category) => {
          const matchedCount = keyword
            ? category.items.filter((item) => matchesGalleryItem(item, keyword)).length
            : category.items.length;
          const isOpen = keyword ? matchedCount > 0 : openIds.includes(category.id);

          return (
            <M3eExpansionPanel
              key={category.id}
              className='gallery-category'
              hidden={matchedCount === 0}
              open={isOpen}
              onOpened={(): void => setCategoryOpen(category.id, true)}
              onClosed={(): void => setCategoryOpen(category.id, false)}
            >
              <span slot='header' className='gallery-category-header'>
                <span>{t(category.titleKey)}</span>
                <span>{t(category.descriptionKey)}</span>
              </span>
              <div className='gallery-grid'>
                {category.items.map((item) => (
                  <article
                    key={item.name}
                    className={item.wide ? 'gallery-item gallery-item-wide' : 'gallery-item'}
                    hidden={keyword !== '' && !matchesGalleryItem(item, keyword)}
                  >
                    {item.content}
                    <div className='gallery-label'>{item.name}</div>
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
