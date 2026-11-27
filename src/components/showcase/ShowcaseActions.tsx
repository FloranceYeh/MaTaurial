import { useState, type JSX, type ReactNode } from 'react';
import { M3eButton } from '@m3e/react/button';
import { M3eButtonGroup } from '@m3e/react/button-group';
import { M3eFab } from '@m3e/react/fab';
import { M3eFabMenu, M3eFabMenuItem, M3eFabMenuTrigger } from '@m3e/react/fab-menu';
import { M3eIcon } from '@m3e/react/icon';
import { M3eIconButton, type M3eIconButtonElement } from '@m3e/react/icon-button';
import { M3eMenu, M3eMenuItem, M3eMenuTrigger } from '@m3e/react/menu';
import { M3eButtonSegment, M3eSegmentedButton } from '@m3e/react/segmented-button';
import { M3eSplitButton } from '@m3e/react/split-button';
import { M3eToolbar } from '@m3e/react/toolbar';

/** 收藏按钮：演示 toggle 状态。 */
const ToggleIconButtonDemo = (): JSX.Element => {
  const [selected, setSelected] = useState(true);
  return (
    <M3eIconButton
      aria-label='收藏'
      toggle
      selected={selected}
      onChange={(event): void => setSelected((event.target as M3eIconButtonElement).selected)}
    >
      <M3eIcon name='favorite' aria-hidden='true' />
    </M3eIconButton>
  );
};

export const ACTION_ITEMS: ReadonlyArray<{ name: string; tags: string; demo: ReactNode }> = [
  {
    name: 'Button',
    tags: 'button 按钮',
    demo: <M3eButton variant='filled'>Hello, M3E</M3eButton>,
  },
  {
    name: 'Icon Button',
    tags: 'icon-button 图标按钮',
    demo: <ToggleIconButtonDemo />,
  },
  {
    name: 'Button Group',
    tags: 'button-group 按钮组',
    demo: (
      <M3eButtonGroup>
        <M3eIconButton aria-label='上一个' variant='tonal'>
          <M3eIcon name='arrow_back' aria-hidden='true' />
        </M3eIconButton>
        <M3eIconButton aria-label='下一个' variant='tonal'>
          <M3eIcon name='arrow_forward' aria-hidden='true' />
        </M3eIconButton>
        <M3eIconButton aria-label='新建' variant='filled'>
          <M3eIcon name='add' aria-hidden='true' />
        </M3eIconButton>
      </M3eButtonGroup>
    ),
  },
  {
    name: 'FAB',
    tags: 'fab 悬浮按钮',
    demo: (
      <M3eFab aria-label='新建'>
        <M3eIcon name='add' aria-hidden='true' />
      </M3eFab>
    ),
  },
  {
    name: 'FAB Menu',
    tags: 'fab-menu 悬浮菜单',
    demo: (
      <>
        <M3eFab aria-label='创建'>
          <M3eFabMenuTrigger htmlFor='gallery-fab-menu'>
            <M3eIcon name='edit' aria-hidden='true' />
          </M3eFabMenuTrigger>
        </M3eFab>
        <M3eFabMenu id='gallery-fab-menu'>
          <M3eFabMenuItem>
            <M3eIcon slot='icon' name='mail' aria-hidden='true' />
            邮件
          </M3eFabMenuItem>
          <M3eFabMenuItem>
            <M3eIcon slot='icon' name='folder' aria-hidden='true' />
            文件
          </M3eFabMenuItem>
        </M3eFabMenu>
      </>
    ),
  },
  {
    name: 'Menu',
    tags: 'menu 菜单',
    demo: (
      <>
        <M3eButton variant='outlined'>
          <M3eMenuTrigger htmlFor='gallery-menu'>打开菜单</M3eMenuTrigger>
        </M3eButton>
        <M3eMenu id='gallery-menu'>
          <M3eMenuItem>复制</M3eMenuItem>
          <M3eMenuItem>重命名</M3eMenuItem>
          <M3eMenuItem>删除</M3eMenuItem>
        </M3eMenu>
      </>
    ),
  },
  {
    name: 'Split Button',
    tags: 'split-button 分隔按钮',
    demo: (
      <>
        <M3eSplitButton>
          <M3eButton slot='leading-button' variant='filled'>
            编辑
          </M3eButton>
          <M3eIconButton slot='trailing-button' aria-label='更多编辑选项' variant='filled' toggle>
            <M3eIcon name='keyboard_arrow_down' aria-hidden='true' />
            <M3eMenuTrigger htmlFor='gallery-split-menu' />
          </M3eIconButton>
        </M3eSplitButton>
        <M3eMenu id='gallery-split-menu'>
          <M3eMenuItem>重命名</M3eMenuItem>
          <M3eMenuItem>复制一份</M3eMenuItem>
        </M3eMenu>
      </>
    ),
  },
  {
    name: 'Toolbar',
    tags: 'toolbar 工具栏',
    demo: (
      <M3eToolbar>
        <M3eIconButton aria-label='刷新' variant='tonal'>
          <M3eIcon name='refresh' aria-hidden='true' />
        </M3eIconButton>
        <M3eIconButton aria-label='设置' variant='tonal'>
          <M3eIcon name='tune' aria-hidden='true' />
        </M3eIconButton>
        <M3eIconButton aria-label='删除' variant='tonal'>
          <M3eIcon name='delete' aria-hidden='true' />
        </M3eIconButton>
      </M3eToolbar>
    ),
  },
  {
    name: 'Segmented Button',
    tags: 'segmented-button 分段按钮',
    demo: (
      <M3eSegmentedButton aria-label='时间范围'>
        <M3eButtonSegment checked>日</M3eButtonSegment>
        <M3eButtonSegment>周</M3eButtonSegment>
        <M3eButtonSegment>月</M3eButtonSegment>
      </M3eSegmentedButton>
    ),
  },
];
