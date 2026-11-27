import { useState, type JSX } from 'react';
import { M3eCheckbox, type M3eCheckboxElement } from '@m3e/react/checkbox';
import { M3eFormField } from '@m3e/react/form-field';
import { M3eRadio, M3eRadioGroup, type M3eRadioElement } from '@m3e/react/radio-group';
import { M3eSlider, M3eSliderThumb, type M3eSliderThumbElement } from '@m3e/react/slider';
import { M3eSwitch, type M3eSwitchElement } from '@m3e/react/switch';
import DemoBlock from './DemoBlock';

const PLAN_OPTIONS = [
  { value: 'basic', label: '基础' },
  { value: 'standard', label: '标准' },
  { value: 'pro', label: '专业' },
] as const;

/** 取出选项的中文名，避免在提示里直接暴露内部取值。 */
const planLabel = (value: string): string =>
  PLAN_OPTIONS.find((option) => option.value === value)?.label ?? value;

/**
 * 输入类组件：文本字段、下拉选择、开关、复选框、单选组和滑块。
 * 每个控件都带可见标签，状态由 React 持有，组件只负责渲染与事件。
 */
const ShowcaseForms = (): JSX.Element => {
  const [projectName, setProjectName] = useState('MaTaurial');
  const [plan, setPlan] = useState('standard');
  const [notifications, setNotifications] = useState(true);
  const [autoUpdate, setAutoUpdate] = useState(false);
  const [launchMode, setLaunchMode] = useState('auto');
  const [volume, setVolume] = useState(40);

  return (
    <>
      <DemoBlock
        title='文本字段'
        hint='标签始终可见；提示文字说明用途，错误文案与原生校验保持一致。'
      >
        <M3eFormField className='demo-field' variant='outlined' hideSubscript='never'>
          <label slot='label' htmlFor='demo-project-name'>
            项目名称
          </label>
          <input
            id='demo-project-name'
            value={projectName}
            onChange={(event): void => setProjectName(event.target.value)}
            autoComplete='off'
          />
          <span slot='hint'>用于窗口标题和打包后的应用名</span>
        </M3eFormField>
      </DemoBlock>

      <DemoBlock title='下拉选择' hint='从固定选项里选一个值；选项很多时用它代替单选组。'>
        <M3eFormField className='demo-field' variant='outlined' hideSubscript='never'>
          <label slot='label' htmlFor='demo-plan'>
            构建方案
          </label>
          {/* 原生 select 放进 m3e-form-field，即可获得统一的描边、标签与提示排布 */}
          <select
            id='demo-plan'
            className='demo-select'
            value={plan}
            onChange={(event): void => setPlan(event.target.value)}
          >
            {PLAN_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <span slot='hint'>当前选择：{planLabel(plan)}</span>
        </M3eFormField>
      </DemoBlock>

      <DemoBlock title='开关与复选框' hint='开关用于立即生效的设置；复选框用于需要一起提交的多选。'>
        <div className='demo-stack'>
          <label className='demo-label'>
            <M3eSwitch
              checked={notifications}
              onChange={(event): void =>
                setNotifications((event.target as M3eSwitchElement).checked)
              }
            />
            接收发布通知
          </label>
          <label className='demo-label'>
            <M3eCheckbox
              checked={autoUpdate}
              onChange={(event): void =>
                setAutoUpdate((event.target as M3eCheckboxElement).checked)
              }
            />
            自动检查更新
          </label>
        </div>
      </DemoBlock>

      <DemoBlock title='单选组' hint='互斥且需要一起看清楚的选项，用单选组比下拉更合适。'>
        <M3eRadioGroup
          aria-label='启动方式'
          onChange={(event): void => setLaunchMode((event.target as M3eRadioElement).value)}
        >
          <label className='demo-label'>
            <M3eRadio value='auto' checked={launchMode === 'auto'} />
            跟随系统
          </label>
          <label className='demo-label'>
            <M3eRadio value='light' checked={launchMode === 'light'} />
            始终浅色
          </label>
          <label className='demo-label'>
            <M3eRadio value='dark' checked={launchMode === 'dark'} />
            始终深色
          </label>
        </M3eRadioGroup>
      </DemoBlock>

      <DemoBlock title='滑块' hint='近似取值的场景；需要精确数值时同时给出文本值。'>
        <div className='demo-stack'>
          <span className='demo-hint'>音量：{volume}%</span>
          <M3eSlider min={0} max={100} step={5} labelled aria-label='音量'>
            <M3eSliderThumb
              value={volume}
              onChange={(event): void =>
                setVolume(Number((event.target as M3eSliderThumbElement).value ?? 0))
              }
            />
          </M3eSlider>
        </div>
      </DemoBlock>
    </>
  );
};

export default ShowcaseForms;
