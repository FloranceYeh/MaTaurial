import type { JSX } from 'react';
import { M3eButton } from '@m3e/react/button';
import { M3eDialog } from '@m3e/react/dialog';
import { M3eHeading } from '@m3e/react/heading';
import { M3eRadio, M3eRadioGroup, type M3eRadioElement } from '@m3e/react/radio-group';
import { M3eSlider, M3eSliderThumb, type M3eSliderThumbElement } from '@m3e/react/slider';
import { M3eSwitch, type M3eSwitchElement } from '@m3e/react/switch';
import { M3eThemeIcon, type ColorScheme } from '@m3e/react/theme';
import { useI18n } from '@i18n/I18nProvider';
import type { MessageKey } from '@i18n';
import { clampDensity, THEME_SEEDS, useAppTheme } from '@theme/ThemeProvider';

const SCHEME_OPTIONS: ReadonlyArray<{ value: ColorScheme; labelKey: MessageKey }> = [
  { value: 'auto', labelKey: 'theme.scheme.auto' },
  { value: 'light', labelKey: 'theme.scheme.light' },
  { value: 'dark', labelKey: 'theme.scheme.dark' },
];

const DENSITY_LABEL_KEYS: Readonly<Record<number, MessageKey>> = {
  [-3]: 'theme.density.mostCompact',
  [-2]: 'theme.density.compact',
  [-1]: 'theme.density.cosy',
  0: 'theme.density.default',
  1: 'theme.density.roomy',
};

type ThemeSettingsDialogProps = {
  open: boolean;
  onClose: () => void;
};

/**
 * 外观设置：所有选项都映射到 `m3e-theme` 的属性。
 */
const ThemeSettingsDialog = ({ open, onClose }: ThemeSettingsDialogProps): JSX.Element => {
  const { settings, updateSettings, resetSettings } = useAppTheme();
  const { t } = useI18n();
  const densityLabelKey = DENSITY_LABEL_KEYS[settings.density] ?? 'theme.density.custom';

  return (
    <M3eDialog
      className='[--m3e-dialog-max-height:min(760px,100%_-_48px)]'
      open={open}
      dismissible
      aria-hidden={open ? undefined : true}
      inert={!open}
      onClosed={onClose}
    >
      <M3eHeading slot='header' variant='title' size='medium'>
        {t('theme.title')}
      </M3eHeading>

      <div className='app-scrollbar flex min-h-0 min-w-[min(380px,76vw)] flex-col gap-5 overflow-y-auto py-2 [&_m3e-slider]:w-full'>
        <section className='flex flex-col gap-2'>
          <M3eHeading
            className='m-0 select-none text-[0.875rem] font-medium text-on-surface-variant'
            variant='label'
            size='medium'
            level={3}
            id='theme-scheme-label'
          >
            {t('theme.scheme')}
          </M3eHeading>
          <M3eRadioGroup
            className='flex flex-wrap gap-x-6 gap-y-2'
            aria-labelledby='theme-scheme-label'
            onChange={(event): void =>
              updateSettings({
                scheme: (event.target as M3eRadioElement).value as ColorScheme,
              })
            }
          >
            {SCHEME_OPTIONS.map((option) => (
              <label
                key={option.value}
                className='inline-flex items-center gap-2.5 text-[0.875rem] text-on-surface'
              >
                <M3eRadio value={option.value} checked={settings.scheme === option.value} />
                {t(option.labelKey)}
              </label>
            ))}
          </M3eRadioGroup>
        </section>

        <section className='flex flex-col gap-2'>
          <M3eHeading
            className='m-0 select-none text-[0.875rem] font-medium text-on-surface-variant'
            variant='label'
            size='medium'
            level={3}
            id='theme-seed-label'
          >
            {t('theme.seed')}
          </M3eHeading>
          <M3eRadioGroup
            className='grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-x-4 gap-y-2'
            aria-labelledby='theme-seed-label'
            onChange={(event): void =>
              updateSettings({ color: (event.target as M3eRadioElement).value })
            }
          >
            {THEME_SEEDS.map((seed) => (
              <label
                key={seed.color}
                className='inline-flex items-center gap-2.5 text-[0.875rem] text-on-surface'
              >
                <M3eRadio value={seed.color} checked={settings.color === seed.color} />
                <M3eThemeIcon color={seed.color} scheme={settings.scheme} aria-hidden='true' />
                {t(seed.labelKey)}
              </label>
            ))}
          </M3eRadioGroup>
        </section>

        <section className='flex flex-col gap-2'>
          <div className='flex items-baseline justify-between gap-4 [&_span]:text-[0.8125rem]'>
            <M3eHeading
              className='m-0 select-none text-[0.875rem] font-medium text-on-surface-variant'
              variant='label'
              size='medium'
              level={3}
              id='theme-density-label'
            >
              {t('theme.density')}
            </M3eHeading>
            <span className='text-on-surface-variant'>{t(densityLabelKey)}</span>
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

        <section className='flex flex-row items-center justify-between gap-4 [&_p]:m-0 [&_p]:mt-0.5 [&_p]:text-[0.8125rem]'>
          <div>
            <M3eHeading
              className='m-0 select-none text-[0.875rem] font-medium text-on-surface-variant'
              variant='label'
              size='medium'
              level={3}
              id='theme-motion-label'
            >
              {t('theme.motion')}
            </M3eHeading>
            <p className='text-on-surface-variant'>{t('theme.motion.hint')}</p>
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

      <div slot='actions' className='flex justify-end gap-2'>
        <M3eButton variant='text' type='button' onClick={resetSettings}>
          {t('theme.reset')}
        </M3eButton>
        <M3eButton variant='filled' type='button' onClick={onClose}>
          {t('theme.done')}
        </M3eButton>
      </div>
    </M3eDialog>
  );
};

export default ThemeSettingsDialog;
