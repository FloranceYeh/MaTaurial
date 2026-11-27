import type { JSX, ReactNode } from 'react';

type ComponentCardProps = {
  /** 组件中文名，卡片底部的主标题。 */
  name: string;
  /** 组件标签名，例如 m3e-button。 */
  tag: string;
  /** 预览区内容，保持精简，只用来说明组件长什么样。 */
  children: ReactNode;
};

/**
 * 单个组件卡片：上方是可直接交互的预览，下方是组件名与标签名。
 * 布局参照 M3E 的组件总览：一类组件排成网格，每格一个组件。
 */
const ComponentCard = ({ name, tag, children }: ComponentCardProps): JSX.Element => (
  <article className='component-card'>
    <div className='component-card__preview'>{children}</div>
    <div className='component-card__meta'>
      <span className='component-card__name'>{name}</span>
      <code className='component-card__tag'>{`<${tag}>`}</code>
    </div>
  </article>
);

export default ComponentCard;
