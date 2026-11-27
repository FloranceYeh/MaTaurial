import { useState, type JSX } from 'react';
import { M3eButton } from '@m3e/react/button';
import { M3eCard } from '@m3e/react/card';
import { M3eDialog } from '@m3e/react/dialog';
import { M3eDivider } from '@m3e/react/divider';
import { M3eExpansionPanel } from '@m3e/react/expansion-panel';
import { M3eHeading } from '@m3e/react/heading';
import ComponentCard from './ComponentCard';
import './showcase.css';

/** 容器类：卡片、展开面板、对话框、分隔线。 */
const ShowcaseSurfaces = (): JSX.Element => {
  const [dialogOpen, setDialogOpen] = useState(false);

  return (
    <div className='component-grid'>
      <ComponentCard name='卡片' tag='m3e-card'>
        <M3eCard variant='outlined' inline>
          <M3eHeading slot='header' variant='title' size='small'>
            设计系统
          </M3eHeading>
          <p slot='content' className='preview-label'>
            12 个文件
          </p>
        </M3eCard>
      </ComponentCard>

      <ComponentCard name='展开面板' tag='m3e-expansion-panel'>
        <div className='preview-column'>
          <M3eExpansionPanel>
            <span slot='header'>详情</span>
            <p className='preview-label'>展开后显示更多设置。</p>
          </M3eExpansionPanel>
        </div>
      </ComponentCard>

      <ComponentCard name='对话框' tag='m3e-dialog'>
        <M3eButton variant='filled' onClick={(): void => setDialogOpen(true)}>
          打开对话框
        </M3eButton>
        <M3eDialog
          open={dialogOpen}
          alert
          dismissible
          aria-hidden={dialogOpen ? undefined : true}
          inert={!dialogOpen}
          onClosed={(): void => setDialogOpen(false)}
        >
          <M3eHeading slot='header' variant='title' size='medium'>
            删除这个项目？
          </M3eHeading>
          <p className='preview-label'>删除后无法恢复。</p>
          <div slot='actions' className='dialog-actions'>
            <M3eButton variant='text' onClick={(): void => setDialogOpen(false)}>
              取消
            </M3eButton>
            <M3eButton variant='filled' onClick={(): void => setDialogOpen(false)}>
              删除
            </M3eButton>
          </div>
        </M3eDialog>
      </ComponentCard>

      <ComponentCard name='分隔线' tag='m3e-divider'>
        <div className='preview-column'>
          <span className='preview-label'>上一组</span>
          <M3eDivider />
          <span className='preview-label'>下一组</span>
        </div>
      </ComponentCard>
    </div>
  );
};

export default ShowcaseSurfaces;
