import type { JSX } from 'react';
import { useNavigate } from 'react-router-dom';
import { M3eButton } from '@m3e/react/button';
import { M3eCard } from '@m3e/react/card';
import { M3eChip } from '@m3e/react/chips';
import { M3eHeading } from '@m3e/react/heading';
import { M3eIcon } from '@m3e/react/icon';
import { M3eIconButton } from '@m3e/react/icon-button';
import { M3eList, M3eListItem } from '@m3e/react/list';
import RuntimeCard from '@components/runtime/RuntimeCard';
import { notify } from '@services/snackbar';
import { openExternal } from '@services/TauriAPI';
import { RouteName } from '@utils/RouteName';
import './WelcomePage.css';

const TECH = [
  { label: 'React 19', icon: 'code' },
  { label: 'M3E 2.13', icon: 'palette' },
  { label: 'Tauri 2', icon: 'terminal' },
  { label: 'TypeScript', icon: 'verified' },
] as const;

const FEATURES = [
  {
    icon: 'palette',
    title: 'Material 3 Expressive',
    description:
      '页面全部由 M3E Web Components 组成，配色、密度、动效来自同一套 m3e-theme tokens，浅色、深色与动态配色都能即时切换。',
  },
  {
    icon: 'terminal',
    title: 'Tauri 2 已接好',
    description:
      'Rust 命令、opener 插件与能力清单都已配置，前端用类型化的 invoke 包装调用，浏览器预览时自动降级。',
  },
  {
    icon: 'code',
    title: '工程质量',
    description:
      'Prettier 统一代码风格，TypeScript 严格模式、路径别名、Hash 路由与 pnpm 锁文件保证结果可复现。',
  },
] as const;

const LAYOUT = [
  {
    path: 'src/components',
    icon: 'layers',
    description: '应用外壳、抽屉导航、外观设置等可复用组件',
  },
  { path: 'src/pages', icon: 'widgets', description: '路由级页面，一个文件对应一个目的地' },
  { path: 'src/services', icon: 'api', description: 'Tauri 调用、图标注册、snackbar 提示' },
  { path: 'src/theme', icon: 'palette', description: '主题边界（m3e-theme）与共享布局工具类' },
  { path: 'src-tauri', icon: 'terminal', description: 'Rust 端：命令、窗口、插件与能力清单' },
] as const;

const COMMANDS = [
  { label: '安装依赖', command: 'pnpm install' },
  { label: '浏览器预览', command: 'pnpm dev' },
  { label: '桌面端调试', command: 'pnpm tauri:dev' },
] as const;

/**
 * 欢迎页：说明模板包含什么、怎么跑起来，并展示运行时信息。
 */
const WelcomePage = (): JSX.Element => {
  const navigate = useNavigate();

  const copyCommand = async (command: string): Promise<void> => {
    try {
      await navigator.clipboard.writeText(command);
      notify(`已复制：${command}`);
    } catch {
      notify('当前环境无法访问剪贴板，请手动复制');
    }
  };

  return (
    <div className='page'>
      <section className='welcome-hero'>
        <M3eHeading variant='display' size='small' level={1}>
          MaTaurial
        </M3eHeading>
        <p className='page__lead'>
          React + Material 3 Expressive + Tauri 的桌面端模板。主题、抽屉导航、路由、Rust 命令与
          Prettier 都已经接好，克隆之后可以直接写业务。
        </p>

        <div className='welcome-hero__actions'>
          <M3eButton
            variant='filled'
            type='button'
            onClick={(): void => {
              void navigate(RouteName.SHOWCASE);
            }}
          >
            <M3eIcon slot='icon' name='widgets' aria-hidden='true' />
            浏览组件
          </M3eButton>
          <M3eButton
            variant='outlined'
            type='button'
            onClick={(): void => {
              void navigate(RouteName.INTEGRATIONS);
            }}
          >
            查看 Tauri 集成
          </M3eButton>
          <M3eButton
            variant='text'
            type='button'
            onClick={(): void => {
              void openExternal('https://matraic.github.io/m3e');
            }}
          >
            打开 M3E 文档
            <M3eIcon slot='trailing-icon' name='open_in_new' aria-hidden='true' />
          </M3eButton>
        </div>

        <div className='welcome-hero__tech'>
          {TECH.map((item) => (
            <M3eChip key={item.label} variant='outlined'>
              <M3eIcon slot='icon' name={item.icon} aria-hidden='true' />
              {item.label}
            </M3eChip>
          ))}
        </div>
      </section>

      <section className='page__section'>
        <M3eHeading variant='headline' size='small' level={2}>
          快速开始
        </M3eHeading>
        <div className='welcome-commands'>
          {COMMANDS.map((item) => (
            <div key={item.command} className='welcome-commands__row'>
              <span className='welcome-commands__label'>{item.label}</span>
              <code className='code welcome-commands__code'>{item.command}</code>
              <M3eIconButton
                aria-label={`复制命令：${item.command}`}
                onClick={(): void => {
                  void copyCommand(item.command);
                }}
              >
                <M3eIcon name='content_copy' aria-hidden='true' />
              </M3eIconButton>
            </div>
          ))}
        </div>
      </section>

      <section className='page__section'>
        <M3eHeading variant='headline' size='small' level={2}>
          模板包含什么
        </M3eHeading>
        <div className='card-grid'>
          {FEATURES.map((feature) => (
            <M3eCard key={feature.title} variant='filled'>
              <div slot='header' className='welcome-card__header'>
                <M3eIcon name={feature.icon} aria-hidden='true' className='welcome-card__icon' />
                <M3eHeading variant='title' size='medium'>
                  {feature.title}
                </M3eHeading>
              </div>
              <p slot='content' className='welcome-card__text'>
                {feature.description}
              </p>
            </M3eCard>
          ))}
        </div>
      </section>

      <section className='page__section'>
        <M3eHeading variant='headline' size='small' level={2}>
          目录结构
        </M3eHeading>
        <M3eList>
          {LAYOUT.map((item) => (
            <M3eListItem key={item.path}>
              <M3eIcon slot='leading' name={item.icon} aria-hidden='true' />
              <span className='code'>{item.path}</span>
              <span slot='supporting-text'>{item.description}</span>
            </M3eListItem>
          ))}
        </M3eList>
      </section>

      <section className='page__section'>
        <M3eHeading variant='headline' size='small' level={2}>
          运行环境
        </M3eHeading>
        <RuntimeCard />
      </section>
    </div>
  );
};

export default WelcomePage;
