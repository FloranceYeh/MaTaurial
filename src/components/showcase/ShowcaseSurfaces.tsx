import type { ReactNode } from 'react';
import { M3eAvatar } from '@m3e/react/avatar';
import { M3eCard } from '@m3e/react/card';
import { M3eContentPane } from '@m3e/react/content-pane';
import { M3eDivider } from '@m3e/react/divider';
import { M3eExpansionPanel } from '@m3e/react/expansion-panel';
import { M3eHeading } from '@m3e/react/heading';
import { M3eIcon } from '@m3e/react/icon';
import { M3eShape } from '@m3e/react/shape';
import { M3eSplitPane } from '@m3e/react/split-pane';

export const CONTENT_ITEMS: ReadonlyArray<{ name: string; tags: string; demo: ReactNode }> = [
  {
    name: 'Card',
    tags: 'card 卡片',
    demo: (
      <M3eCard variant='outlined' inline>
        <M3eHeading slot='header' variant='title' size='small'>
          设计系统
        </M3eHeading>
        <p slot='content' className='demo-caption'>
          12 个文件
        </p>
      </M3eCard>
    ),
  },
  {
    name: 'Expansion Panel',
    tags: 'expansion-panel 展开面板',
    demo: (
      <M3eExpansionPanel>
        <span slot='header'>详情</span>
        <p className='demo-caption'>展开后显示更多设置。</p>
      </M3eExpansionPanel>
    ),
  },
  {
    name: 'Divider',
    tags: 'divider 分隔线',
    demo: (
      <div className='demo-column'>
        <span className='demo-caption'>上一组</span>
        <M3eDivider />
        <span className='demo-caption'>下一组</span>
      </div>
    ),
  },
  {
    name: 'Avatar',
    tags: 'avatar 头像',
    demo: <M3eAvatar>MT</M3eAvatar>,
  },
  {
    name: 'Heading',
    tags: 'heading 标题',
    demo: (
      <div className='demo-column'>
        <M3eHeading variant='title' size='medium' level={3}>
          Title
        </M3eHeading>
        <M3eHeading variant='label' size='large' level={4}>
          Label
        </M3eHeading>
      </div>
    ),
  },
  {
    name: 'Icon',
    tags: 'icon 图标',
    demo: (
      <div className='demo-inline'>
        <M3eIcon name='widgets' aria-hidden='true' />
        <M3eIcon name='palette' aria-hidden='true' />
        <M3eIcon name='terminal' aria-hidden='true' />
        <M3eIcon name='verified' aria-hidden='true' />
      </div>
    ),
  },
  {
    name: 'Shape',
    tags: 'shape 形状',
    demo: (
      <div className='demo-inline'>
        <M3eShape className='preview-shape' name='flower' />
        <M3eShape className='preview-shape' name='arch' />
        <M3eShape className='preview-shape' name='gem' />
      </div>
    ),
  },
  {
    name: 'Content Pane',
    tags: 'content-pane 内容面板',
    demo: (
      <M3eContentPane className='preview-pane'>
        <p className='demo-caption'>带形状与内边距的滚动容器。</p>
      </M3eContentPane>
    ),
  },
  {
    name: 'Split Pane',
    tags: 'split-pane 分隔面板',
    demo: (
      <M3eSplitPane className='split-demo' value={50} label='调整分栏宽度'>
        <div slot='start' className='split-demo__pane'>
          左侧
        </div>
        <div slot='end' className='split-demo__pane'>
          右侧
        </div>
      </M3eSplitPane>
    ),
  },
];
