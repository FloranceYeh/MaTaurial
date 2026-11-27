import type { JSX } from 'react';
import { M3eButton } from '@m3e/react/button';
import { M3eDialog } from '@m3e/react/dialog';
import { M3eHeading } from '@m3e/react/heading';
import { M3eRadio, M3eRadioGroup, type M3eRadioElement } from '@m3e/react/radio-group';
import { M3eSlider, M3eSliderThumb, type M3eSliderThumbElement } from '@m3e/react/slider';
import { M3eSwitch, type M3eSwitchElement } from '@m3e/react/switch';
import { M3eThemeIcon, type ColorScheme } from '@m3e/react/theme';
import { clampDensity, THEME_SEEDS, useAppTheme } from '@theme/ThemeProvider';
import './ThemeSettingsDialog.css';

const SCHEME_OPTIONS: ReadonlyArray<{ value: ColorScheme; label: string }> = [
  { value: 'auto', label: '跟随系统' },
  { value: 'light', label: '浅色' },
  { value: 'dark', label: '深色' },
];

const DENSITY_LABEL: Record<number, string> = {
  [-3]: '最紧凑',
  [-2]: '紧凑',
  [-1]: '较紧凑',
  0: '标准',
  1: '宽松',
};

type ThemeSettingsDialogProps = {
  open: boolean;
  onClose: () => void;
};

/**
 * 外观设置面板。
 *
 * 演示了 M3E 的对话框、单选组、滑块与开关如何与 React 状态配合：
 * 所有选择最终都落到 `m3e-theme` 的属性上，由主题统一生成配色与动效。
 */
const ThemeSettingsDialog = ({ open, onClose }: ThemeSettingsDialogProps): JSX.Element => {
  const { settings, updateSettings, resetSettings } = useAppTheme();

  return (
    <M3eDialog
      className='theme-settings-dialog'
      open={open}
      dismissible
      aria-hidden={open ? undefined : true}
      inert={!open}
      onClosed={onClose}
    >
      <M3eHeading slot='header' variant='title' size='medium'>
        外观设置
      </M3eHeading>

      <div className='theme-settings'>
        <section className='theme-settings__group'>
          <M3eHeading
            className='theme-settings__label'
            variant='label'
            size='medium'
            level={3}
            id='theme-scheme-label'
          >
            配色方案
          </M3eHeading>
          <M3eRadioGroup
            className='theme-settings__options'
            aria-labelledby='theme-scheme-label'
            onChange={(event): void =>
              updateSettings({
                scheme: (event.target as M3eRadioElement).value as ColorScheme,
              })
            }
          >
            {SCHEME_OPTIONS.map((option) => (
              <label key={option.value} className='theme-settings__option'>
                <M3eRadio value={option.value} checked={settings.scheme === option.value} />
                {option.label}
              </label>
            ))}
          </M3eRadioGroup>
        </section>

        <section className='theme-settings__group'>
          <M3eHeading
            className='theme-settings__label'
            variant='label'
            size='medium'
            level={3}
            id='theme-seed-label'
          >
            品牌种子色
          </M3eHeading>
          <M3eRadioGroup
            className='theme-settings__seeds'
            aria-labelledby='theme-seed-label'
            onChange={(event): void =>
              updateSettings({ color: (event.target as M3eRadioElement).value })
            }
          >
            {THEME_SEEDS.map((seed) => (
              <label key={seed.color} className='theme-settings__seed'>
                <M3eRadio value={seed.color} checked={settings.color === seed.color} />
                <M3eThemeIcon color={seed.color} scheme={settings.scheme} aria-hidden='true' />
                {seed.name}
              </label>
            ))}
          </M3eRadioGroup>
        </section>

        <section className='theme-settings__group'>
          <div className='theme-settings__value'>
            <M3eHeading
              className='theme-settings__label'
              variant='label'
              size='medium'
              level={3}
              id='theme-density-label'
            >
              界面密度
            </M3eHeading>
            <span className='muted'>{DENSITY_LABEL[settings.density] ?? '自定义'}</span>
          </div>
          <M3eSlider
            aria-labelledby='theme-density-label'
            min={-3}
            max={1}
            step={1}
            discrete
            labelled
          >
            <M3eSliderThumb
              value={settings.density}
              onChange={(event): void =>
                updateSettings({
                  density: clampDensity(Number((event.target as M3eSliderThumbElement).value ?? 0)),
                })
              }
            />
          </M3eSlider>
        </section>

        <section className='theme-settings__group theme-settings__switch'>
          <div>
            <M3eHeading
              className='theme-settings__label'
              variant='label'
              size='medium'
              level={3}
              id='theme-motion-label'
            >
              Expressive 动效
            </M3eHeading>
            <p className='muted'>关闭后改用更克制的标准弹簧曲线。</p>
          </div>
          <M3eSwitch
            aria-labelledby='theme-motion-label'
            checked={settings.motion === 'expressive'}
            onChange={(event): void =>
              updateSettings({
                motion: (event.target as M3eSwitchElement).checked ? 'expressive' : 'standard',
              })
            }
          />
        </section>
      </div>

      <div slot='actions' className='theme-settings__actions'>
        <M3eButton variant='text' type='button' onClick={resetSettings}>
          恢复默认
        </M3eButton>
        <M3eButton variant='filled' type='button' onClick={onClose}>
          完成
        </M3eButton>
      </div>
    </M3eDialog>
  );
};

export default ThemeSettingsDialog;
