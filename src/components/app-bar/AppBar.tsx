import { useState, type JSX } from 'react';
import { M3eAppBar } from '@m3e/react/app-bar';
import { M3eChip } from '@m3e/react/chips';
import { M3eDrawerToggle } from '@m3e/react/drawer-container';
import { M3eIcon } from '@m3e/react/icon';
import { M3eIconButton } from '@m3e/react/icon-button';
import type { ColorScheme } from '@m3e/react/theme';
import ThemeSettingsDialog from '@components/theme/ThemeSettingsDialog';
import { useAppTheme } from '@theme/ThemeProvider';
import { APP_DISPLAY_NAME, NAV_DRAWER_ID } from '@utils/constants';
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
  /** 抽屉是否展开：用于同步菜单按钮的选中态与图标。 */
  drawerOpen: boolean;
};

/**
 * 标题栏：菜单开关、品牌与当前目的地、版本号，以及配色切换与外观设置入口。
 * 它位于内容面板之外，因此始终可见，并与侧边抽屉一起"包住"主内容。
 */
const AppBar = ({ destination, drawerOpen }: AppBarProps): JSX.Element => {
  const { settings, updateSettings, isDark } = useAppTheme();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const nextScheme = NEXT_SCHEME[settings.scheme];

  return (
    <>
      <M3eAppBar className='app-bar'>
        {/* 抽屉开关：m3e-drawer-toggle 负责与抽屉状态联动，按钮本身是 toggle 语义 */}
        <M3eIconButton
          slot='leading'
          toggle
          selected={drawerOpen}
          aria-label={drawerOpen ? '收起导航菜单' : '展开导航菜单'}
        >
          <M3eIcon name='menu' aria-hidden='true' />
          <M3eIcon slot='selected' name='menu_open' aria-hidden='true' />
          <M3eDrawerToggle htmlFor={NAV_DRAWER_ID} />
        </M3eIconButton>

        <span slot='title' className='app-bar__title'>
          {APP_DISPLAY_NAME}
        </span>
        <span slot='subtitle' className='app-bar__subtitle'>
          {destination.label}
        </span>

        <div slot='trailing' className='app-bar__actions'>
          <M3eChip variant='outlined' className='app-bar__version'>
            v{__APP_VERSION__}
          </M3eChip>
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
