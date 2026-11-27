import { useState, type JSX, type ReactNode } from 'react';
import { M3eAutocomplete } from '@m3e/react/autocomplete';
import { M3eCheckbox, type M3eCheckboxElement } from '@m3e/react/checkbox';
import { M3eAssistChip, M3eChipSet, M3eFilterChip } from '@m3e/react/chips';
import { M3eFormField } from '@m3e/react/form-field';
import { M3eOption } from '@m3e/react/option';
import { M3eRadio, M3eRadioGroup } from '@m3e/react/radio-group';
import { M3eSearchBar } from '@m3e/react/search';
import { M3eIcon } from '@m3e/react/icon';
import { M3eSlider, M3eSliderThumb, type M3eSliderThumbElement } from '@m3e/react/slider';
import { M3eSwitch, type M3eSwitchElement } from '@m3e/react/switch';
import { M3eTextareaAutosize } from '@m3e/react/textarea-autosize';

const SwitchDemo = (): JSX.Element => {
  const [checked, setChecked] = useState(true);
  return (
    <label className='demo-inline'>
      <M3eSwitch
        checked={checked}
        onChange={(event): void => setChecked((event.target as M3eSwitchElement).checked)}
      />
      接收通知
    </label>
  );
};

const CheckboxDemo = (): JSX.Element => {
  const [checked, setChecked] = useState(true);
  return (
    <label className='demo-inline'>
      <M3eCheckbox
        checked={checked}
        onChange={(event): void => setChecked((event.target as M3eCheckboxElement).checked)}
      />
      自动更新
    </label>
  );
};

const SliderDemo = (): JSX.Element => {
  const [value, setValue] = useState(40);
  return (
    <div className='demo-column'>
      <M3eSlider min={0} max={100} step={10} labelled aria-label='音量'>
        <M3eSliderThumb
          value={value}
          onChange={(event): void =>
            setValue(Number((event.target as M3eSliderThumbElement).value ?? 0))
          }
        />
      </M3eSlider>
      <p className='demo-caption'>音量 {value}%</p>
    </div>
  );
};

export const INPUT_ITEMS: ReadonlyArray<{ name: string; tags: string; demo: ReactNode }> = [
  {
    name: 'Form Field',
    tags: 'form-field 文本字段',
    demo: (
      <M3eFormField className='field-narrow' variant='outlined'>
        <label slot='label' htmlFor='gallery-name'>
          项目名称
        </label>
        <input id='gallery-name' defaultValue='MaTaurial' autoComplete='off' />
      </M3eFormField>
    ),
  },
  {
    name: 'Autocomplete',
    tags: 'autocomplete 自动补全 下拉',
    demo: (
      <div className='demo-column'>
        <M3eFormField className='field-narrow' variant='outlined'>
          <label slot='label' htmlFor='gallery-plan'>
            构建方案
          </label>
          <input id='gallery-plan' placeholder='输入或选择' autoComplete='off' />
        </M3eFormField>
        <M3eAutocomplete htmlFor='gallery-plan'>
          <M3eOption>基础</M3eOption>
          <M3eOption>标准</M3eOption>
          <M3eOption>专业</M3eOption>
        </M3eAutocomplete>
      </div>
    ),
  },
  {
    name: 'Checkbox',
    tags: 'checkbox 复选框',
    demo: <CheckboxDemo />,
  },
  {
    name: 'Radio Group',
    tags: 'radio-group 单选组',
    demo: (
      <M3eRadioGroup aria-label='配色'>
        <label className='demo-inline'>
          <M3eRadio value='auto' checked />
          跟随系统
        </label>
        <label className='demo-inline'>
          <M3eRadio value='dark' />
          深色
        </label>
      </M3eRadioGroup>
    ),
  },
  {
    name: 'Switch',
    tags: 'switch 开关',
    demo: <SwitchDemo />,
  },
  {
    name: 'Slider',
    tags: 'slider 滑块',
    demo: <SliderDemo />,
  },
  {
    name: 'Chips',
    tags: 'chips 标签 chip',
    demo: (
      <M3eChipSet>
        <M3eAssistChip>查看详情</M3eAssistChip>
        <M3eFilterChip selected>已筛选</M3eFilterChip>
      </M3eChipSet>
    ),
  },
  {
    name: 'Search',
    tags: 'search 搜索',
    demo: (
      <M3eSearchBar clearable>
        <M3eIcon slot='leading' name='search' aria-hidden='true' />
        <input slot='input' aria-label='搜索组件' placeholder='搜索组件' />
      </M3eSearchBar>
    ),
  },
  {
    name: 'Textarea Autosize',
    tags: 'textarea 多行文本',
    demo: (
      <div className='demo-column'>
        <M3eFormField variant='outlined'>
          <label slot='label' htmlFor='gallery-notes'>
            备注
          </label>
          <textarea id='gallery-notes' rows={2} placeholder='写点什么' />
        </M3eFormField>
        <M3eTextareaAutosize htmlFor='gallery-notes' />
      </div>
    ),
  },
];
