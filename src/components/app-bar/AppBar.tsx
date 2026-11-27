import { useState, type JSX } from 'react';
import { M3eAppBar } from '@m3e/react/app-bar';
import { M3eButton } from '@m3e/react/button';
import { M3eButtonGroup } from '@m3e/react/button-group';
import { M3eChip } from '@m3e/react/chips';
import { M3eDrawerToggle } from '@m3e/react/drawer-container';
import { M3eIcon } from '@m3e/react/icon';
import { M3eIconButton } from '@m3e/react/icon-button';
import ThemeSettingsDialog from '@components/theme/ThemeSettingsDialog';
import { useI18n } from '@i18n/I18nProvider';
import { APP_DISPLAY_NAME, NAV_DRAWER_ID } from '@utils/constants';
import type { Destination } from '@utils/destinations';
import './AppBar.css';

type AppBarProps = {
  destination: Destination;
  /** 抽屉是否展开：用于同步菜单按钮的选中态与图标。 */
  drawerOpen: boolean;
};

/**
 * 标题栏：菜单开关、品牌与当前目的地、版本号，以及语言切换与外观设置入口。
 * 它位于内容面板之外，因此始终可见，并与侧边抽屉一起"包住"主内容。
 *
 * 浅色 / 深色切换放在外观设置里；这里留给语言，因为语言是更常用的一次性选择。
 */
const AppBar = ({ destination, drawerOpen }: AppBarProps): JSX.Element => {
  const { language, toggleLanguage, t } = useI18n();
  const [settingsOpen, setSettingsOpen] = useState(false);

  return (
    <>
      <M3eAppBar className='app-bar'>
        {/* 抽屉开关：m3e-drawer-toggle 负责与抽屉状态联动，按钮本身是 toggle 语义 */}
        <M3eIconButton
          slot='leading'
          toggle
          selected={drawerOpen}
          aria-label={t(drawerOpen ? 'appbar.menu.collapse' : 'appbar.menu.expand')}
        >
          <M3eIcon name='menu' aria-hidden='true' />
          <M3eIcon slot='selected' name='menu_open' aria-hidden='true' />
          <M3eDrawerToggle htmlFor={NAV_DRAWER_ID} />
        </M3eIconButton>

        <span slot='title' className='app-bar__title'>
          {APP_DISPLAY_NAME}
        </span>
        <span slot='subtitle' className='app-bar__subtitle'>
          {t(destination.labelKey)}
        </span>

        <div slot='trailing' className='app-bar__actions'>
          <M3eChip variant='outlined' className='app-bar__version'>
            v{__APP_VERSION__}
          </M3eChip>
          <M3eButtonGroup variant='connected' className='app-bar__group'>
            <M3eButton variant='text' aria-label={t('appbar.language')} onClick={toggleLanguage}>
              <M3eIcon slot='icon' name='translate' aria-hidden='true' />
              <span className='app-bar__language-label'>{language === 'en' ? '中文' : 'EN'}</span>
            </M3eButton>
            <M3eIconButton
              aria-label={t('appbar.settings')}
              onClick={(): void => setSettingsOpen(true)}
            >
              <M3eIcon name='tune' aria-hidden='true' />
            </M3eIconButton>
          </M3eButtonGroup>
        </div>
      </M3eAppBar>

      <ThemeSettingsDialog open={settingsOpen} onClose={(): void => setSettingsOpen(false)} />
    </>
  );
};

export default AppBar;
