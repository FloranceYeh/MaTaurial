import { useState, type JSX } from 'react';
import { M3eAutocomplete } from '@m3e/react/autocomplete';
import { M3eCheckbox, type M3eCheckboxElement } from '@m3e/react/checkbox';
import { M3eFormField } from '@m3e/react/form-field';
import { M3eOption } from '@m3e/react/option';
import { M3eRadio, M3eRadioGroup } from '@m3e/react/radio-group';
import { M3eSlider, M3eSliderThumb } from '@m3e/react/slider';
import { M3eSwitch, type M3eSwitchElement } from '@m3e/react/switch';
import ComponentCard from './ComponentCard';
import './showcase.css';

/** 输入与选择类：文本字段、下拉选择、开关、复选框、单选组、滑块。 */
const ShowcaseForms = (): JSX.Element => {
  const [notifications, setNotifications] = useState(true);
  const [autoUpdate, setAutoUpdate] = useState(false);

  return (
    <div className='component-grid'>
      <ComponentCard name='文本字段' tag='m3e-form-field'>
        <M3eFormField className='field-narrow' variant='outlined'>
          <label slot='label' htmlFor='preview-name'>
            项目名称
          </label>
          <input id='preview-name' defaultValue='MaTaurial' autoComplete='off' />
        </M3eFormField>
      </ComponentCard>

      <ComponentCard name='下拉选择' tag='m3e-autocomplete'>
        <div className='preview-column'>
          <M3eFormField className='field-narrow' variant='outlined'>
            <label slot='label' htmlFor='preview-plan'>
              构建方案
            </label>
            <input id='preview-plan' placeholder='输入或选择' autoComplete='off' />
          </M3eFormField>
          {/* htmlFor 即文档里的 for="preview-plan"，用于把下拉挂到输入框上 */}
          <M3eAutocomplete htmlFor='preview-plan'>
            <M3eOption>基础</M3eOption>
            <M3eOption>标准</M3eOption>
            <M3eOption>专业</M3eOption>
          </M3eAutocomplete>
        </div>
      </ComponentCard>

      <ComponentCard name='开关' tag='m3e-switch'>
        <label className='preview-label'>
          <M3eSwitch
            checked={notifications}
            onChange={(event): void => setNotifications((event.target as M3eSwitchElement).checked)}
          />
          通知
        </label>
      </ComponentCard>

      <ComponentCard name='复选框' tag='m3e-checkbox'>
        <label className='preview-label'>
          <M3eCheckbox
            checked={autoUpdate}
            onChange={(event): void => setAutoUpdate((event.target as M3eCheckboxElement).checked)}
          />
          自动更新
        </label>
      </ComponentCard>

      <ComponentCard name='单选组' tag='m3e-radio-group'>
        <M3eRadioGroup aria-label='配色'>
          <label className='preview-label'>
            <M3eRadio value='auto' checked />
            跟随系统
          </label>
          <label className='preview-label'>
            <M3eRadio value='dark' />
            深色
          </label>
        </M3eRadioGroup>
      </ComponentCard>

      <ComponentCard name='滑块' tag='m3e-slider'>
        <div className='preview-column'>
          <M3eSlider min={0} max={100} step={10} labelled aria-label='音量'>
            <M3eSliderThumb value={40} />
          </M3eSlider>
        </div>
      </ComponentCard>
    </div>
  );
};

export default ShowcaseForms;
