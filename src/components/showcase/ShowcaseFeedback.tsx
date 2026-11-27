import { useState, type JSX } from 'react';
import { M3eButton } from '@m3e/react/button';
import { M3eCallout } from '@m3e/react/callout';
import {
  M3eCircularProgressIndicator,
  M3eLinearProgressIndicator,
} from '@m3e/react/progress-indicator';
import { M3eDialog } from '@m3e/react/dialog';
import { M3eHeading } from '@m3e/react/heading';
import { M3eIcon } from '@m3e/react/icon';
import { M3eIconButton } from '@m3e/react/icon-button';
import { M3eLoadingIndicator } from '@m3e/react/loading-indicator';
import { M3eSkeleton } from '@m3e/react/skeleton';
import { M3eTooltip } from '@m3e/react/tooltip';
import { notify } from '@services/snackbar';
import DemoBlock from './DemoBlock';

/**
 * 反馈类组件：进度、snackbar、对话框、工具提示、提示条与骨架屏。
 */
const ShowcaseFeedback = (): JSX.Element => {
  const [dialogOpen, setDialogOpen] = useState(false);

  return (
    <>
      <DemoBlock
        title='进度与加载'
        hint='已知进度用确定性指示器并给出数值；耗时未知时才用加载指示器。'
      >
        <div className='demo-stack'>
          <M3eLinearProgressIndicator value={65} aria-label='同步进度 65%' />
          <div className='demo-row'>
            <M3eCircularProgressIndicator value={70} aria-label='资源准备 70%' />
            <M3eLoadingIndicator variant='contained' aria-label='正在检查更新' />
            <span className='demo-hint'>不确定耗时只表达"正在处理"，不编造百分比</span>
          </div>
        </div>
      </DemoBlock>

      <DemoBlock title='Snackbar' hint='短暂、非阻塞的反馈；可撤销的操作把"撤销"放进提示里。'>
        <div className='demo-row'>
          <M3eButton variant='tonal' onClick={(): void => notify('设置已保存')}>
            普通提示
          </M3eButton>
          <M3eButton
            variant='tonal'
            onClick={(): void =>
              notify('已删除 1 个项目', {
                action: '撤销',
                onAction: (): void => notify('已恢复该项目'),
              })
            }
          >
            带操作的提示
          </M3eButton>
        </div>
      </DemoBlock>

      <DemoBlock
        title='对话框'
        hint='需要用户确认的操作；焦点被限制在对话框内，关闭后回到触发按钮。'
      >
        <div className='demo-row'>
          <M3eButton variant='filled' onClick={(): void => setDialogOpen(true)}>
            删除项目…
          </M3eButton>
        </div>

        <M3eDialog open={dialogOpen} alert dismissible onClosed={(): void => setDialogOpen(false)}>
          <M3eHeading slot='header' variant='title' size='medium'>
            删除这个项目？
          </M3eHeading>
          <p className='demo-hint'>删除后无法恢复，相关的构建记录也会一并清除。</p>
          <div slot='actions' className='demo-dialog-actions'>
            <M3eButton variant='text' onClick={(): void => setDialogOpen(false)}>
              取消
            </M3eButton>
            <M3eButton
              variant='filled'
              onClick={(): void => {
                setDialogOpen(false);
                notify('项目已删除', {
                  action: '撤销',
                  onAction: (): void => notify('已恢复该项目'),
                });
              }}
            >
              删除
            </M3eButton>
          </div>
        </M3eDialog>
      </DemoBlock>

      <DemoBlock title='工具提示' hint='用来补充说明，不承载关键信息；鼠标悬停与键盘聚焦都能触发。'>
        <div className='demo-row'>
          <M3eIconButton id='demo-sync-button' variant='tonal' aria-label='立即同步'>
            <M3eIcon name='refresh' aria-hidden='true' />
          </M3eIconButton>
          <M3eTooltip htmlFor='demo-sync-button'>从云端拉取最新数据</M3eTooltip>
        </div>
      </DemoBlock>

      <DemoBlock
        title='提示条与骨架屏'
        hint='错误需要常驻时用 callout；结构未就绪时用骨架屏占位，避免整页空白。'
      >
        <div className='demo-stack'>
          <M3eCallout variant='error' shape='rounded'>
            <M3eIcon slot='icon' name='warning' aria-hidden='true' />
            <span slot='label'>同步失败，请检查网络后重试</span>
          </M3eCallout>
          <M3eSkeleton className='demo-skeleton' shape='rounded' animation='pulse' />
          <M3eSkeleton
            className='demo-skeleton demo-skeleton--short'
            shape='rounded'
            animation='pulse'
          />
        </div>
      </DemoBlock>
    </>
  );
};

export default ShowcaseFeedback;
