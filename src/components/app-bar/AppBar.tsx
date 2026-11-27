import { useState, type JSX } from 'react';
import { M3eAppBar } from '@m3e/react/app-bar';
import { M3eIcon } from '@m3e/react/icon';
import { M3eIconButton } from '@m3e/react/icon-button';
import type { ColorScheme } from '@m3e/react/theme';
import ThemeSettingsDialog from '@components/theme/ThemeSettingsDialog';
import { useAppTheme } from '@theme/ThemeProvider';
import { CONTENT_ID } from '@utils/constants';
import type { Destination } from '@utils/destinations';
import './AppBar.css';

const SCHEME_LABEL: Record<ColorScheme, string> = {
  auto: '跟随系统',
  light: '浅色',
  dark: '深色',
};

const NEXT_SCHEME: Record<ColorScheme, ColorScheme> = {
  auto: 'light',
  light: 'dark',
  dark: 'auto',
};

type AppBarProps = {
  destination: Destination;
};

/**
 * 顶栏：显示当前目的地，并提供配色切换与外观设置入口。
 * 通过 `htmlFor` 绑定到滚动容器，滚动时由 M3E 自动处理抬升效果。
 */
const AppBar = ({ destination }: AppBarProps): JSX.Element => {
  const { settings, updateSettings, isDark } = useAppTheme();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const nextScheme = NEXT_SCHEME[settings.scheme];

  return (
    <>
      <M3eAppBar className='app-bar' htmlFor={CONTENT_ID}>
        <span slot='leading' className='app-bar__brand'>
          <M3eIcon name='auto_awesome_motion' aria-hidden='true' />
        </span>
        <span slot='title' className='app-bar__title'>
          {destination.label}
        </span>
        <span slot='subtitle' className='app-bar__subtitle'>
          {destination.summary}
        </span>

        <div slot='trailing' className='app-bar__actions'>
          <M3eIconButton
            aria-label={`配色：${SCHEME_LABEL[settings.scheme]}，切换到${SCHEME_LABEL[nextScheme]}`}
            onClick={(): void => updateSettings({ scheme: nextScheme })}
          >
            <M3eIcon name={isDark ? 'dark_mode' : 'light_mode'} aria-hidden='true' />
          </M3eIconButton>
          <M3eIconButton aria-label='外观设置' onClick={(): void => setSettingsOpen(true)}>
            <M3eIcon name='tune' aria-hidden='true' />
          </M3eIconButton>
        </div>
      </M3eAppBar>

      <ThemeSettingsDialog open={settingsOpen} onClose={(): void => setSettingsOpen(false)} />
    </>
  );
};

export default AppBar;
