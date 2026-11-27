import type { JSX } from 'react';
import { M3eIcon } from '@m3e/react/icon';
import { M3eList, M3eListItem } from '@m3e/react/list';
import { M3eTab, M3eTabPanel, M3eTabs } from '@m3e/react/tabs';
import ComponentCard from './ComponentCard';
import './showcase.css';

/** 导航与数据展示：选项卡、列表。 */
const ShowcaseNavigation = (): JSX.Element => (
  <div className='component-grid'>
    <ComponentCard name='选项卡' tag='m3e-tabs'>
      <div className='preview-column'>
        <M3eTabs variant='primary'>
          <M3eTab htmlFor='preview-tab-one' selected>
            概览
          </M3eTab>
          <M3eTab htmlFor='preview-tab-two'>细节</M3eTab>
          <M3eTabPanel id='preview-tab-one'>
            <p className='preview-label'>概览内容</p>
          </M3eTabPanel>
          <M3eTabPanel id='preview-tab-two'>
            <p className='preview-label'>细节内容</p>
          </M3eTabPanel>
        </M3eTabs>
      </div>
    </ComponentCard>

    <ComponentCard name='列表' tag='m3e-list'>
      <div className='preview-column'>
        <M3eList>
          <M3eListItem>
            <M3eIcon slot='leading' name='folder' aria-hidden='true' />
            设计系统
            <span slot='trailing'>12</span>
          </M3eListItem>
          <M3eListItem>
            <M3eIcon slot='leading' name='schedule' aria-hidden='true' />
            发布记录
            <span slot='trailing'>4</span>
          </M3eListItem>
        </M3eList>
      </div>
    </ComponentCard>
  </div>
);

export default ShowcaseNavigation;
