import { useState, type JSX } from 'react';
import { M3eButton } from '@m3e/react/button';
import { M3eFab } from '@m3e/react/fab';
import { M3eIcon } from '@m3e/react/icon';
import { M3eIconButton, type M3eIconButtonElement } from '@m3e/react/icon-button';
import DemoBlock from './DemoBlock';

const VARIANTS = [
  { value: 'filled', label: 'Filled' },
  { value: 'tonal', label: 'Tonal' },
  { value: 'elevated', label: 'Elevated' },
  { value: 'outlined', label: 'Outlined' },
  { value: 'text', label: 'Text' },
] as const;

const SIZES = [
  { value: 'small', label: 'Small' },
  { value: 'medium', label: 'Medium' },
  { value: 'large', label: 'Large' },
] as const;

/**
 * 操作类组件：按钮的强调层级、尺寸与状态，图标按钮与 FAB。
 */
const ShowcaseActions = (): JSX.Element => {
  const [pinned, setPinned] = useState(true);

  return (
    <>
      <DemoBlock
        title='强调层级'
        hint='按重要性选择变体：filled 最强，text 最弱，同一区域不要并列多个最高强调。'
      >
        <div className='demo-row'>
          {VARIANTS.map((variant) => (
            <M3eButton key={variant.value} variant={variant.value}>
              {variant.label}
            </M3eButton>
          ))}
        </div>
      </DemoBlock>

      <DemoBlock
        title='尺寸与禁用态'
        hint='尺寸随时可改；禁用态通过文字与图标的低透明度表达，而不只是颜色。'
      >
        <div className='demo-row'>
          {SIZES.map((size) => (
            <M3eButton key={size.value} variant='filled' size={size.value}>
              {size.label}
            </M3eButton>
          ))}
          <M3eButton variant='filled' disabled>
            Disabled
          </M3eButton>
        </div>
      </DemoBlock>

      <DemoBlock
        title='图标按钮与切换'
        hint='图标按钮必须提供可访问名称；切换态同时改变形状与选中指示，不只依赖颜色。'
      >
        <div className='demo-row'>
          <M3eIconButton
            aria-label='收藏'
            toggle
            selected={pinned}
            onChange={(event): void => setPinned((event.target as M3eIconButtonElement).selected)}
          >
            <M3eIcon name='favorite' aria-hidden='true' />
          </M3eIconButton>
          <M3eIconButton aria-label='刷新' variant='tonal'>
            <M3eIcon name='refresh' aria-hidden='true' />
          </M3eIconButton>
          <M3eIconButton aria-label='删除' variant='outlined'>
            <M3eIcon name='delete' aria-hidden='true' />
          </M3eIconButton>
        </div>
      </DemoBlock>

      <DemoBlock
        title='悬浮操作按钮（FAB）'
        hint='用于当前屏幕最重要且频繁的动作；展开态把标签写清楚，避免只放图标。'
      >
        <div className='demo-row'>
          <M3eFab variant='primary' aria-label='新建'>
            <M3eIcon name='add' aria-hidden='true' />
          </M3eFab>
          <M3eFab extended variant='primary'>
            <M3eIcon name='add' aria-hidden='true' />
            <span slot='label'>新建项目</span>
          </M3eFab>
        </div>
      </DemoBlock>
    </>
  );
};

export default ShowcaseActions;
