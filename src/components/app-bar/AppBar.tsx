import { useEffect, useState, type JSX } from 'react';
import { M3eAppBar } from '@m3e/react/app-bar';
import { M3eButton } from '@m3e/react/button';
import { M3eButtonGroup } from '@m3e/react/button-group';
import { M3eChip } from '@m3e/react/chips';
import { M3eDrawerToggle } from '@m3e/react/drawer-container';
import { M3eIcon } from '@m3e/react/icon';
import { M3eIconButton } from '@m3e/react/icon-button';
import { getCurrentWindow, type Window } from '@tauri-apps/api/window';
import WindowControls from '@components/app-bar/WindowControls';
import ThemeSettingsDialog from '@components/theme/ThemeSettingsDialog';
import { useI18n } from '@i18n/I18nProvider';
import { isTauri } from '@services/TauriAPI';
import { APP_DISPLAY_NAME, NAV_DRAWER_ID } from '@utils/constants';
import type { Destination } from '@utils/destinations';

type AppBarProps = {
  destination: Destination;
  /** 抽屉是否展开，用于同步菜单按钮。 */
  drawerOpen: boolean;
};

/**
 * 顶栏：抽屉开关、应用名、当前页面、版本、语言与外观入口。
 */
const AppBar = ({ destination, drawerOpen }: AppBarProps): JSX.Element => {
  const { language, toggleLanguage, t } = useI18n();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [desktopWindow, setDesktopWindow] = useState<Window | null>(null);

  useEffect(() => {
    if (!isTauri()) return;

    const currentWindow = getCurrentWindow();
    let active = true;
    // isDecorated 只在 Tauri 桌面端可用。
    void currentWindow.isDecorated().then(
      (decorated) => {
        if (active && !decorated) setDesktopWindow(currentWindow);
      },
      () => undefined,
    );

    return (): void => {
      active = false;
    };
  }, []);

  return (
    <>
      <M3eAppBar
        className='bg-transparent [--m3e-app-bar-container-color:transparent] [--m3e-app-bar-container-color-on-scroll:transparent]'
        data-tauri-drag-region={desktopWindow ? 'deep' : undefined}
      >
        {/* 抽屉开关：m3e-drawer-toggle 负责与抽屉联动 */}
        <M3eIconButton
          slot='leading'
          toggle
          selected={drawerOpen}
          data-tauri-drag-region={desktopWindow ? 'false' : undefined}
          aria-label={t(drawerOpen ? 'appbar.menu.collapse' : 'appbar.menu.expand')}
        >
          <M3eIcon name='menu' aria-hidden='true' />
          <M3eIcon slot='selected' name='menu_open' aria-hidden='true' />
          <M3eDrawerToggle htmlFor={NAV_DRAWER_ID} />
        </M3eIconButton>

        <span slot='title' className={desktopWindow ? 'max-[460px]:text-base' : undefined}>
          {APP_DISPLAY_NAME}
        </span>
        <span slot='subtitle' className='max-[600px]:hidden'>
          {t(destination.labelKey)}
        </span>

        <div
          slot='trailing'
          className='flex items-center gap-1'
          data-tauri-drag-region={desktopWindow ? 'false' : undefined}
        >
          <M3eChip
            variant='outlined'
            className={`pointer-events-none me-2 ${desktopWindow ? 'max-sm:hidden' : 'max-[600px]:hidden'}`}
          >
            v{__APP_VERSION__}
          </M3eChip>
          <M3eButtonGroup
            variant='connected'
            className='ms-1 rounded-3xl bg-secondary-container [&_m3e-button]:[--m3e-button-container-height:48px] app-bar-action-colors'
          >
            <M3eButton variant='text' aria-label={t('appbar.language')} onClick={toggleLanguage}>
              <M3eIcon slot='icon' name='translate' aria-hidden='true' />
              <span className={desktopWindow ? 'max-sm:hidden' : 'max-[421px]:hidden'}>
                {language === 'en' ? 'EN' : '中文'}
              </span>
            </M3eButton>
            <M3eIconButton
              aria-label={t('appbar.settings')}
              onClick={(): void => setSettingsOpen(true)}
            >
              <M3eIcon name='tune' aria-hidden='true' />
            </M3eIconButton>
          </M3eButtonGroup>
          {desktopWindow && <WindowControls desktopWindow={desktopWindow} />}
        </div>
      </M3eAppBar>

      <ThemeSettingsDialog open={settingsOpen} onClose={(): void => setSettingsOpen(false)} />
    </>
  );
};

export default AppBar;
