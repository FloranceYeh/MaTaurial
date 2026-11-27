import type { JSX, ReactNode } from 'react';
import { M3eHeading } from '@m3e/react/heading';
import './DemoBlock.css';

type DemoBlockProps = {
  title: string;
  /** 一句话说明这个示例演示了什么。 */
  hint?: string;
  children: ReactNode;
};

/**
 * 示例容器。
 *
 * 所有示例都放在圆角面板里并标注标题，排版参考组件文档的"示例 + 说明"结构，
 * 但不提供任何外部文档链接——示例本身就是说明。
 */
const DemoBlock = ({ title, hint, children }: DemoBlockProps): JSX.Element => (
  <section className='demo'>
    <header className='demo__head'>
      <M3eHeading variant='title' size='small' level={3}>
        {title}
      </M3eHeading>
      {hint ? <p className='demo__hint muted'>{hint}</p> : null}
    </header>
    <div className='demo__body'>{children}</div>
  </section>
);

export default DemoBlock;
