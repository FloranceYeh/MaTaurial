import { invoke } from '@tauri-apps/api/core';
import { openUrl } from '@tauri-apps/plugin-opener';
import { translate } from '@i18n';
import type { Language } from '@i18n';

/** Rust 端 `app_info` 命令返回的数据结构（字段与 serde 的 camelCase 输出一致）。 */
export type AppInfo = {
  name: string;
  version: string;
  tauriVersion: string;
  os: string;
  arch: string;
};

/** 是否运行在 Tauri 宿主里；浏览器预览时相关命令不可用。 */
export const isTauri = (): boolean =>
  typeof window !== 'undefined' && '__TAURI_INTERNALS__' in window;

/** 读取应用与运行时信息（见 src-tauri/src/lib.rs 的 `app_info` 命令）。 */
export const getAppInfo = (): Promise<AppInfo> => invoke<AppInfo>('app_info');

/** 浏览器预览时的占位信息，字段与 `app_info` 保持一致，避免页面出现整列空值。 */
export const browserAppInfo = (): AppInfo => ({
  name: __APP_NAME__,
  version: __APP_VERSION__,
  tauriVersion: '—',
  os: translate('runtime.browser'),
  arch: '—',
});

/** 调用 Rust 端的 `greet` 命令；语言决定 Rust 返回哪种问候。 */
export const greet = (name: string, language: Language): Promise<string> =>
  invoke<string>('greet', { name, language });

/**
 * 打开外部链接。
 * 桌面端交给 opener 插件（走系统浏览器），浏览器预览时退回 `window.open`。
 */
export const openExternal = async (url: string): Promise<void> => {
  if (isTauri()) {
    await openUrl(url);
    return;
  }
  window.open(url, '_blank', 'noopener,noreferrer');
};
