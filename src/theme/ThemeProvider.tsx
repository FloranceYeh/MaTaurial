import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useMemo,
  useState,
  type JSX,
  type ReactNode,
} from 'react';
import {
  M3eTheme,
  type ColorScheme,
  type M3eThemeElement,
  type MotionScheme,
} from '@m3e/react/theme';
import { useMediaQuery } from '@hooks/useMediaQuery';
import type { MessageKey } from '@i18n';
import { THEME_STORAGE_KEY } from '@utils/constants';

/** 应用级外观设置，全部直接映射到 `m3e-theme` 的属性。 */
export type ThemeSettings = {
  /** 配色来源：跟随系统 / 强制浅色 / 强制深色。 */
  scheme: ColorScheme;
  /** 密度，M3E 主题支持 -3 到 +1。 */
  density: number;
  /** 动效风格。 */
  motion: MotionScheme;
  /** 品牌种子色，M3E 会据此生成整套配色。 */
  color: string;
};

export const DEFAULT_THEME_SETTINGS: ThemeSettings = {
  scheme: 'auto',
  density: 0,
  motion: 'expressive',
  color: '#6750a4',
};

/** 品牌色候选，用于设置面板中的色卡。 */
export const THEME_SEEDS: ReadonlyArray<{ id: string; labelKey: MessageKey; color: string }> = [
  { id: 'violet', labelKey: 'theme.seed.violet', color: '#6750a4' },
  { id: 'lagoon', labelKey: 'theme.seed.lagoon', color: '#006a6a' },
  { id: 'clay', labelKey: 'theme.seed.clay', color: '#8b5000' },
  { id: 'pine', labelKey: 'theme.seed.pine', color: '#2e6b4f' },
];

const STORAGE_KEY = THEME_STORAGE_KEY;
const SCHEMES: readonly ColorScheme[] = ['auto', 'light', 'dark'];
const MOTIONS: readonly MotionScheme[] = ['standard', 'expressive'];

type ThemeContextValue = {
  settings: ThemeSettings;
  /** 合并式更新，只传需要变化的字段。 */
  updateSettings: (patch: Partial<ThemeSettings>) => void;
  resetSettings: () => void;
  /** 当前实际生效的深浅色，供图标与文案使用。 */
  isDark: boolean;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

const isColorScheme = (value: unknown): value is ColorScheme =>
  typeof value === 'string' && SCHEMES.includes(value as ColorScheme);

const isMotionScheme = (value: unknown): value is MotionScheme =>
  typeof value === 'string' && MOTIONS.includes(value as MotionScheme);

/** 把任意数值收敛到 M3E 主题支持的密度区间（-3 ~ +1）。 */
export const clampDensity = (value: number): number => Math.min(1, Math.max(-3, Math.round(value)));

const isHexColor = (value: unknown): value is string =>
  typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value);

/** 读取本地偏好；任何字段不合法都回退到默认值，避免脏数据破坏主题。 */
const readStoredSettings = (): ThemeSettings => {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_THEME_SETTINGS;

    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null) return DEFAULT_THEME_SETTINGS;

    const stored = parsed as Partial<Record<keyof ThemeSettings, unknown>>;
    return {
      scheme: isColorScheme(stored.scheme) ? stored.scheme : DEFAULT_THEME_SETTINGS.scheme,
      density:
        typeof stored.density === 'number'
          ? clampDensity(stored.density)
          : DEFAULT_THEME_SETTINGS.density,
      motion: isMotionScheme(stored.motion) ? stored.motion : DEFAULT_THEME_SETTINGS.motion,
      color: isHexColor(stored.color) ? stored.color : DEFAULT_THEME_SETTINGS.color,
    };
  } catch {
    return DEFAULT_THEME_SETTINGS;
  }
};

type ThemeProviderProps = {
  children: ReactNode;
};

/**
 * 应用主题边界。
 *
 * - 所有 M3E 组件都放在 `m3e-theme` 内部，从而继承同一套配色、密度与动效；
 * - 用户偏好持久化到 localStorage，只保存"选择"而不是生成后的调色板；
 * - 同步 `<html>` 的 color-scheme，让原生滚动条与表单控件跟随主题。
 */
export const ThemeProvider = ({ children }: ThemeProviderProps): JSX.Element => {
  const [settings, setSettings] = useState<ThemeSettings>(readStoredSettings);
  const prefersDark = useMediaQuery('(prefers-color-scheme: dark)');
  const isDark = settings.scheme === 'dark' || (settings.scheme === 'auto' && prefersDark);
  const themeRef = useRef<M3eThemeElement>(null);
  const mirroredTokens = useRef<string[]>([]);

  /**
   * 把 m3e-theme 生成的 `--md-sys-*` 变量同步到 `<html>`。
   *
   * M3E 的下拉面板、菜单、snackbar 等浮层会挂到 `<body>` 下，
   * 它们在 `m3e-theme` 子树之外，拿不到主题变量，只能继承 documentElement 上的值。
   * 不同步的话，这些浮层会一直使用 M3E 的默认浅色。
   */
  const mirrorThemeTokens = useCallback((): void => {
    const theme = themeRef.current;
    if (!theme) return;

    const computed = window.getComputedStyle(theme);
    const root = document.documentElement;
    const names: string[] = [];

    for (let index = 0; index < computed.length; index += 1) {
      const name = computed[index];
      if (name.startsWith('--md-sys-')) {
        root.style.setProperty(name, computed.getPropertyValue(name));
        names.push(name);
      }
    }

    mirroredTokens.current = names;
  }, []);

  // 主题属性变化后，等 m3e-theme 自己完成一次更新，再镜像变量
  useEffect(() => {
    const frame = window.requestAnimationFrame(mirrorThemeTokens);
    return (): void => window.cancelAnimationFrame(frame);
  }, [settings, mirrorThemeTokens]);

  useEffect(() => {
    const root = document.documentElement;
    return (): void => {
      for (const name of mirroredTokens.current) {
        root.style.removeProperty(name);
      }
    };
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // 隐私模式或存储被禁用时忽略，主题仍然生效。
    }
  }, [settings]);

  useEffect(() => {
    const root = document.documentElement;
    root.style.colorScheme = isDark ? 'dark' : 'light';
    root.dataset.theme = isDark ? 'dark' : 'light';
  }, [isDark]);

  const updateSettings = useCallback((patch: Partial<ThemeSettings>): void => {
    setSettings((previous) => ({ ...previous, ...patch }));
  }, []);

  const resetSettings = useCallback((): void => setSettings(DEFAULT_THEME_SETTINGS), []);

  const value = useMemo<ThemeContextValue>(
    () => ({ settings, updateSettings, resetSettings, isDark }),
    [settings, updateSettings, resetSettings, isDark],
  );

  return (
    <ThemeContext.Provider value={value}>
      <M3eTheme
        ref={themeRef}
        color={settings.color}
        variant='tonal-spot'
        scheme={settings.scheme}
        contrast='standard'
        density={settings.density}
        motion={settings.motion}
        strongFocus
        onChange={mirrorThemeTokens}
      >
        {children}
      </M3eTheme>
    </ThemeContext.Provider>
  );
};

/** 读取主题设置。必须在 `ThemeProvider` 内部调用。 */
export const useAppTheme = (): ThemeContextValue => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useAppTheme 必须在 ThemeProvider 内部使用');
  }
  return context;
};
