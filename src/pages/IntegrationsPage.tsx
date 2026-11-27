import { useCallback, useState, type JSX } from 'react';
import { M3eButton } from '@m3e/react/button';
import { M3eCallout } from '@m3e/react/callout';
import { M3eFormField } from '@m3e/react/form-field';
import { M3eHeading } from '@m3e/react/heading';
import { M3eIcon } from '@m3e/react/icon';
import { M3eList, M3eListItem } from '@m3e/react/list';
import { M3eLoadingIndicator } from '@m3e/react/loading-indicator';
import {
  browserAppInfo,
  getAppInfo,
  greet,
  isTauri,
  openExternal,
  type AppInfo,
} from '@services/TauriAPI';
import { useTauriApi } from '@services/useTauriApi';
import './IntegrationsPage.css';

const CAPABILITIES = [
  {
    icon: 'api',
    title: 'Rust 命令',
    description:
      'greet 与 app_info 注册在 src-tauri/src/lib.rs，前端通过 services/TauriAPI 封装调用。',
  },
  {
    icon: 'link',
    title: 'opener 插件',
    description: 'capabilities/default.json 已授权 opener:default，用系统浏览器打开外部链接。',
  },
  {
    icon: 'computer',
    title: '窗口与打包',
    description: 'tauri.conf.json 定义窗口标题、初始尺寸、开发端口与打包目标。',
  },
  {
    icon: 'verified',
    title: '能力白名单',
    description: '只声明用到的权限；新增插件时同步更新能力清单，避免默认放开全部接口。',
  },
] as const;

const errorMessage = (cause: unknown): string => {
  if (cause instanceof Error) return cause.message;
  if (typeof cause === 'string') return cause;
  return '未知错误';
};

const describeRuntime = (desktop: boolean): string =>
  desktop ? 'Tauri 桌面端（Rust 运行时）' : '浏览器预览（命令不可用）';

/**
 * Tauri 集成页：调用 Rust 命令、打开外部链接、查看能力清单与本机信息。
 * 在浏览器预览里所有 Tauri 调用都会降级，页面会明确说明当前环境。
 */
const IntegrationsPage = (): JSX.Element => {
  const desktop = isTauri();
  const [name, setName] = useState('MaTaurial');
  const [greeting, setGreeting] = useState<string | null>(null);
  const [greetError, setGreetError] = useState<string | null>(null);
  const [calling, setCalling] = useState(false);

  const loadAppInfo = useCallback(
    async (): Promise<AppInfo> => (desktop ? getAppInfo() : browserAppInfo()),
    [desktop],
  );
  const { data: info, loading, error } = useTauriApi(loadAppInfo, [desktop]);

  const callGreet = async (): Promise<void> => {
    setCalling(true);
    setGreetError(null);
    try {
      setGreeting(await greet(name));
    } catch (cause) {
      setGreeting(null);
      setGreetError(errorMessage(cause));
    } finally {
      setCalling(false);
    }
  };

  const rows = [
    { label: '运行环境', value: describeRuntime(desktop), icon: 'computer' },
    { label: '应用名称', value: info?.name ?? '—', icon: 'layers' },
    { label: '应用版本', value: info?.version ?? '—', icon: 'verified' },
    { label: 'Tauri 版本', value: info?.tauriVersion ?? '—', icon: 'bolt' },
    { label: '操作系统 / 架构', value: info ? `${info.os} / ${info.arch}` : '—', icon: 'public' },
  ];

  return (
    <div className='page'>
      <header className='integrations-header'>
        <M3eHeading variant='display' size='small' level={1}>
          Tauri 集成
        </M3eHeading>
        <p className='page__lead'>
          模板已经配置好 Rust 命令、插件与能力清单。下面的示例会真实调用宿主：桌面端走
          Rust，浏览器预览时给出明确提示。
        </p>
      </header>

      {desktop ? null : (
        <M3eCallout variant='surface' shape='rounded'>
          <M3eIcon slot='icon' name='science' aria-hidden='true' />
          <span slot='label'>
            当前在浏览器中预览。运行 <code>pnpm tauri:dev</code> 启动桌面端后，命令才会真正执行。
          </span>
        </M3eCallout>
      )}

      <section className='page__section'>
        <M3eHeading variant='headline' size='small' level={2}>
          调用 Rust 命令
        </M3eHeading>
        <p className='hint'>
          <code>greet</code> 接收一个名字并返回拼好的问候语，演示参数传递与返回值。
        </p>

        <form
          className='integrations-form'
          onSubmit={(event): void => {
            event.preventDefault();
            void callGreet();
          }}
        >
          <M3eFormField className='field-narrow' variant='outlined'>
            <label slot='label' htmlFor='greet-name'>
              名字
            </label>
            <input
              id='greet-name'
              value={name}
              onChange={(event): void => setName(event.target.value)}
              autoComplete='off'
            />
            <span slot='hint'>传给 Rust 端 greet 命令的参数</span>
          </M3eFormField>

          <div className='integrations-form__actions'>
            <M3eButton variant='filled' type='button' onClick={(): void => void callGreet()}>
              调用 greet
            </M3eButton>
            <M3eButton
              variant='outlined'
              type='button'
              onClick={(): void => {
                void openExternal('https://example.com');
              }}
            >
              打开外部链接
              <M3eIcon slot='trailing-icon' name='open_in_new' aria-hidden='true' />
            </M3eButton>
          </div>
        </form>

        {calling ? <M3eLoadingIndicator variant='uncontained' aria-label='正在调用命令' /> : null}

        {greeting ? (
          <M3eCallout variant='secondary' shape='rounded'>
            <M3eIcon slot='icon' name='check_circle' aria-hidden='true' />
            <span slot='label'>{greeting}</span>
          </M3eCallout>
        ) : null}

        {greetError ? (
          <M3eCallout variant='error' shape='rounded'>
            <M3eIcon slot='icon' name='warning' aria-hidden='true' />
            <span slot='label'>调用失败：{greetError}</span>
          </M3eCallout>
        ) : null}
      </section>

      <section className='page__section'>
        <M3eHeading variant='headline' size='small' level={2}>
          本机信息
        </M3eHeading>
        <p className='hint'>由 app_info 命令返回，浏览器预览时显示占位值。</p>
        {loading ? (
          <M3eLoadingIndicator variant='uncontained' aria-label='正在读取本机信息' />
        ) : null}
        {error ? (
          <M3eCallout variant='error' shape='rounded'>
            <M3eIcon slot='icon' name='warning' aria-hidden='true' />
            <span slot='label'>读取失败：{error}</span>
          </M3eCallout>
        ) : null}
        <M3eList>
          {rows.map((row) => (
            <M3eListItem key={row.label}>
              <M3eIcon slot='leading' name={row.icon} aria-hidden='true' />
              {row.label}
              <span slot='trailing'>{row.value}</span>
            </M3eListItem>
          ))}
        </M3eList>
      </section>

      <section className='page__section'>
        <M3eHeading variant='headline' size='small' level={2}>
          能力与插件
        </M3eHeading>
        <M3eList>
          {CAPABILITIES.map((item) => (
            <M3eListItem key={item.title}>
              <M3eIcon slot='leading' name={item.icon} aria-hidden='true' />
              {item.title}
              <span slot='supporting-text'>{item.description}</span>
            </M3eListItem>
          ))}
        </M3eList>
      </section>
    </div>
  );
};

export default IntegrationsPage;
