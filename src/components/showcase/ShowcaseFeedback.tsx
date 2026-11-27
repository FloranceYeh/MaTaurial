import { useState, type JSX } from 'react';
import { M3eBadge } from '@m3e/react/badge';
import { M3eButton } from '@m3e/react/button';
import { M3eCallout } from '@m3e/react/callout';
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
import ComponentCard from './ComponentCard';
import './showcase.css';

/** 沟通与反馈：进度、加载、轻提示、提示条、工具提示、骨架屏、徽标。 */
const ShowcaseFeedback = (): JSX.Element => {
  const [sent, setSent] = useState(false);

  return (
    <div className='component-grid'>
      <ComponentCard name='线性进度' tag='m3e-linear-progress-indicator'>
        <div className='preview-column'>
          <M3eLinearProgressIndicator value={65} aria-label='同步进度 65%' />
        </div>
      </ComponentCard>

      <ComponentCard name='环形进度' tag='m3e-circular-progress-indicator'>
        <M3eCircularProgressIndicator value={70} aria-label='资源准备 70%' />
      </ComponentCard>

      <ComponentCard name='加载指示' tag='m3e-loading-indicator'>
        <M3eLoadingIndicator variant='contained' aria-label='正在加载' />
      </ComponentCard>

      <ComponentCard name='轻提示' tag='m3e-snackbar'>
        <M3eButton
          variant='tonal'
          onClick={(): void => {
            setSent(true);
            notify('已保存到本地', { action: '撤销', onAction: (): void => setSent(false) });
          }}
        >
          {sent ? '再提示一次' : '显示提示'}
        </M3eButton>
      </ComponentCard>

      <ComponentCard name='提示条' tag='m3e-callout'>
        <M3eCallout variant='error' shape='rounded'>
          <M3eIcon slot='icon' name='warning' aria-hidden='true' />
          <span slot='label'>同步失败</span>
        </M3eCallout>
      </ComponentCard>

      <ComponentCard name='工具提示' tag='m3e-tooltip'>
        <M3eIconButton id='preview-tooltip-anchor' variant='tonal' aria-label='立即同步'>
          <M3eIcon name='refresh' aria-hidden='true' />
        </M3eIconButton>
        <M3eTooltip htmlFor='preview-tooltip-anchor'>从云端拉取最新数据</M3eTooltip>
      </ComponentCard>

      <ComponentCard name='骨架屏' tag='m3e-skeleton'>
        <div className='preview-column'>
          <M3eSkeleton className='skeleton-preview' shape='rounded' animation='pulse' />
          <M3eSkeleton className='skeleton-preview' shape='rounded' animation='pulse' />
          <M3eSkeleton className='skeleton-preview' shape='rounded' animation='pulse' />
        </div>
      </ComponentCard>

      <ComponentCard name='徽标' tag='m3e-badge'>
        <M3eIconButton id='preview-badge-anchor' variant='tonal' aria-label='收件箱，12 条未读'>
          <M3eIcon name='mail' aria-hidden='true' />
        </M3eIconButton>
        <M3eBadge htmlFor='preview-badge-anchor' position='above-after'>
          12
        </M3eBadge>
      </ComponentCard>
    </div>
  );
};

export default ShowcaseFeedback;
