import { useEffect, useState, type JSX } from 'react';
import { M3eIcon } from '@m3e/react/icon';
import { M3eIconButton } from '@m3e/react/icon-button';
import type { Window } from '@tauri-apps/api/window';
import { useI18n } from '@i18n/I18nProvider';
import { notify } from '@services/snackbar';

const WindowControls = ({ desktopWindow }: { desktopWindow: Window }): JSX.Element => {
  const { t } = useI18n();
  const [maximized, setMaximized] = useState(false);

  useEffect(() => {
    let active = true;
    const syncMaximized = async (): Promise<void> => {
      const value = await desktopWindow.isMaximized();
      if (active) setMaximized(value);
    };
    const reportError = (error: unknown): void => {
      if (active) console.error('Failed to read the window state', error);
    };
    const subscription = desktopWindow.onResized(() => {
      void syncMaximized().catch(reportError);
    });
    void subscription.then(syncMaximized).catch(reportError);

    return (): void => {
      active = false;
      void subscription.then((unlisten) => unlisten()).catch(reportError);
    };
  }, [desktopWindow]);

  const run = (action: () => Promise<void>): void => {
    void action().catch((error: unknown) => {
      console.error('Window control failed', error);
      notify(t('appbar.window.error'));
    });
  };
  const maximizeLabel = t(maximized ? 'appbar.window.restore' : 'appbar.window.maximize');

  return (
    <div
      role='group'
      aria-label={t('appbar.window.controls')}
      className='ms-1 flex shrink-0 items-center [--_icon-button-min-size:32px] [--m3e-icon-button-icon-size:20px]'
    >
      <M3eIconButton
        size='extra-small'
        aria-label={t('appbar.window.minimize')}
        onClick={(): void => run(() => desktopWindow.minimize())}
      >
        <M3eIcon name='remove' aria-hidden='true' />
      </M3eIconButton>
      <M3eIconButton
        size='extra-small'
        aria-label={maximizeLabel}
        onClick={(): void =>
          run(async () => {
            await desktopWindow.toggleMaximize();
            setMaximized(await desktopWindow.isMaximized());
          })
        }
      >
        <M3eIcon name={maximized ? 'filter_none' : 'crop_square'} aria-hidden='true' />
      </M3eIconButton>
      <M3eIconButton
        size='extra-small'
        aria-label={t('appbar.window.close')}
        className='[--m3e-icon-button-hover-icon-color:var(--md-sys-color-error)] [--m3e-icon-button-hover-state-layer-color:var(--md-sys-color-error)] [--m3e-icon-button-pressed-icon-color:var(--md-sys-color-error)]'
        onClick={(): void => run(() => desktopWindow.close())}
      >
        <M3eIcon name='close' aria-hidden='true' />
      </M3eIconButton>
    </div>
  );
};

export default WindowControls;
