import { useState, type JSX } from 'react';
import { M3eButton } from '@m3e/react/button';
import { M3eFab } from '@m3e/react/fab';
import { M3eIcon } from '@m3e/react/icon';
import { M3eIconButton, type M3eIconButtonElement } from '@m3e/react/icon-button';
import ComponentCard from './ComponentCard';
import './showcase.css';

/** 操作类：按钮、图标按钮、悬浮操作按钮。 */
const ShowcaseActions = (): JSX.Element => {
  const [pinned, setPinned] = useState(true);

  return (
    <div className='component-grid'>
      <ComponentCard name='按钮' tag='m3e-button'>
        <M3eButton variant='filled'>Hello, M3E</M3eButton>
      </ComponentCard>

      <ComponentCard name='图标按钮' tag='m3e-icon-button'>
        <M3eIconButton
          aria-label='收藏'
          toggle
          selected={pinned}
          onChange={(event): void => setPinned((event.target as M3eIconButtonElement).selected)}
        >
          <M3eIcon name='favorite' aria-hidden='true' />
        </M3eIconButton>
      </ComponentCard>

      <ComponentCard name='悬浮操作按钮' tag='m3e-fab'>
        <M3eFab variant='primary' aria-label='新建'>
          <M3eIcon name='add' aria-hidden='true' />
        </M3eFab>
      </ComponentCard>

      <ComponentCard name='按钮组' tag='m3e-button'>
        <div className='preview-column'>
          <M3eButton variant='tonal' size='small'>
            Tonal
          </M3eButton>
          <M3eButton variant='outlined' size='small'>
            Outlined
          </M3eButton>
        </div>
      </ComponentCard>
    </div>
  );
};

export default ShowcaseActions;
