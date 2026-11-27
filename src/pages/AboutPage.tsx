import type { JSX } from 'react';
import { M3eHeading } from '@m3e/react/heading';

const AboutPage = (): JSX.Element => (
  <div className='page'>
    <M3eHeading variant='display' size='small' level={1}>
      关于
    </M3eHeading>
    <p className='page__lead'>关于页内容正在补充中。</p>
  </div>
);

export default AboutPage;
