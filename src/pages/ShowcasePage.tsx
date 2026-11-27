import type { JSX } from 'react';
import { M3eHeading } from '@m3e/react/heading';

const ShowcasePage = (): JSX.Element => (
  <div className='page'>
    <M3eHeading variant='display' size='small' level={1}>
      组件展示
    </M3eHeading>
    <p className='page__lead'>组件展示页内容正在补充中。</p>
  </div>
);

export default ShowcasePage;
