import type { JSX } from 'react';
import { M3eHeading } from '@m3e/react/heading';

const WelcomePage = (): JSX.Element => (
  <div className='page'>
    <M3eHeading variant='display' size='small' level={1}>
      欢迎使用 MaTaurial
    </M3eHeading>
    <p className='page__lead'>欢迎页内容正在补充中。</p>
  </div>
);

export default WelcomePage;
