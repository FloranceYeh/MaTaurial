import { useState, type JSX, type ReactNode } from 'react';
import { M3eBadge } from '@m3e/react/badge';
import { M3eButton } from '@m3e/react/button';
import { M3eCallout } from '@m3e/react/callout';
import { M3eDialog } from '@m3e/react/dialog';
import { M3eHeading } from '@m3e/react/heading';
import { M3eIcon } from '@m3e/react/icon';
import { M3eIconButton } from '@m3e/react/icon-button';
import { M3eLoadingIndicator } from '@m3e/react/loading-indicator';
import {
  M3eCircularProgressIndicator,
  M3eLinearProgressIndicator,
} from '@m3e/react/progress-indicator';
import { M3eSkeleton } from '@m3e/react/skeleton';
import { M3eTooltip } from '@m3e/react/tooltip';
import { notify } from '@services/snackbar';

const DialogDemo = (): JSX.Element => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <M3eButton variant='filled' onClick={(): void => setOpen(true)}>
        打开对话框
      </M3eButton>
      <M3eDialog
        open={open}
        alert
        dismissible
        aria-hidden={open ? undefined : true}
        inert={!open}
        onClosed={(): void => setOpen(false)}
      >
        <M3eHeading slot='header' variant='title' size='medium'>
          删除这个项目？
        </M3eHeading>
        <p className='demo-caption'>删除后无法恢复。</p>
        <div slot='actions' className='demo-inline'>
          <M3eButton variant='text' onClick={(): void => setOpen(false)}>
            取消
          </M3eButton>
          <M3eButton variant='filled' onClick={(): void => setOpen(false)}>
            删除
          </M3eButton>
        </div>
      </M3eDialog>
    </>
  );
};

export const FEEDBACK_ITEMS: ReadonlyArray<{ name: string; tags: string; demo: ReactNode }> = [
  {
    name: 'Progress Indicator',
    tags: 'progress-indicator 进度',
    demo: (
      <div className='demo-column'>
        <M3eLinearProgressIndicator value={65} aria-label='进度 65%' />
        <M3eCircularProgressIndicator value={70} aria-label='进度 70%' />
      </div>
    ),
  },
  {
    name: 'Loading Indicator',
    tags: 'loading-indicator 加载',
    demo: <M3eLoadingIndicator variant='contained' aria-label='正在加载' />,
  },
  {
    name: 'Callout',
    tags: 'callout 提示条',
    demo: (
      <M3eCallout variant='error' shape='rounded'>
        <M3eIcon slot='icon' name='warning' aria-hidden='true' />
        <span slot='label'>同步失败</span>
      </M3eCallout>
    ),
  },
  {
    name: 'Dialog',
    tags: 'dialog 对话框',
    demo: <DialogDemo />,
  },
  {
    name: 'Snackbar',
    tags: 'snackbar 轻提示',
    demo: (
      <M3eButton variant='tonal' onClick={(): void => notify('已保存到本地')}>
        显示提示
      </M3eButton>
    ),
  },
  {
    name: 'Tooltip',
    tags: 'tooltip 工具提示',
    demo: (
      <>
        <M3eIconButton id='gallery-tooltip-anchor' variant='tonal' aria-label='立即同步'>
          <M3eIcon name='refresh' aria-hidden='true' />
        </M3eIconButton>
        <M3eTooltip htmlFor='gallery-tooltip-anchor'>从云端拉取最新数据</M3eTooltip>
      </>
    ),
  },
  {
    name: 'Skeleton',
    tags: 'skeleton 骨架屏',
    demo: (
      <div className='demo-column'>
        <M3eSkeleton className='skeleton-line' shape='rounded' animation='pulse' />
        <M3eSkeleton className='skeleton-line' shape='rounded' animation='pulse' />
        <M3eSkeleton className='skeleton-line' shape='rounded' animation='pulse' />
      </div>
    ),
  },
  {
    name: 'Badge',
    tags: 'badge 徽标',
    demo: (
      <>
        <M3eIconButton id='gallery-badge-anchor' variant='tonal' aria-label='收件箱，12 条未读'>
          <M3eIcon name='mail' aria-hidden='true' />
        </M3eIconButton>
        <M3eBadge htmlFor='gallery-badge-anchor' position='above-after'>
          12
        </M3eBadge>
      </>
    ),
  },
];
