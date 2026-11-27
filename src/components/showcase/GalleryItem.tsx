import type { JSX, ReactNode } from 'react';
import './showcase.css';

type GalleryItemProps = {
  /** 组件名，对应 M3E 文档里的组件页标题。 */
  name: string;
  /** 预览区内容，保持精简，能看出组件长什么样即可。 */
  children: ReactNode;
};

/**
 * 组件画廊中的一项：上方是浅色预览区，下方是组件名。
 * 结构与 M3E 官方组件总览的 gallery-item 一致，只是不挂文档链接，因此也没有箭头。
 */
const GalleryItem = ({ name, children }: GalleryItemProps): JSX.Element => (
  <article className='gallery-item'>
    <div className='gallery-demo'>{children}</div>
    <div className='gallery-label'>{name}</div>
  </article>
);

export default GalleryItem;
