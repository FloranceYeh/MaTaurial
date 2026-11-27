import type { JSX } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { M3eButton } from '@m3e/react/button';
import { M3eCard } from '@m3e/react/card';
import { M3eHeading } from '@m3e/react/heading';
import { M3eIcon } from '@m3e/react/icon';
import { M3eIconButton } from '@m3e/react/icon-button';
import { M3eList, M3eListItem } from '@m3e/react/list';
import { M3eShape } from '@m3e/react/shape';
import RuntimeCard from '@components/runtime/RuntimeCard';
import { notify } from '@services/snackbar';
import { APP_DISPLAY_NAME } from '@utils/constants';
import { RouteName } from '@utils/RouteName';
import './WelcomePage.css';

const ENTRIES = [
  {
    to: RouteName.SHOWCASE,
    icon: 'widgets',
    title: '组件展示',
    text: '按类别浏览模板里可用的 M3E 组件',
  },
  {
    to: RouteName.INTEGRATIONS,
    icon: 'extension',
    title: 'Tauri 集成',
    text: '调用 Rust 命令，查看本机与能力清单',
  },
  {
    to: RouteName.ABOUT,
    icon: 'info',
    title: '关于模板',
    text: '技术栈、设计取舍与版本信息',
  },
] as const;

const COMMANDS = [
  { label: '安装依赖', command: 'pnpm install' },
  { label: '浏览器预览', command: 'pnpm dev' },
  { label: '桌面端调试', command: 'pnpm tauri:dev' },
] as const;

/**
 * 欢迎页。
 *
 * 首屏是一张 `m3e-card`：标题、说明、入口按钮与装饰形状都放进它的插槽，
 * 下面的快捷入口同样是可点击的 `m3e-card`，命令列表用 `m3e-list`。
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
      <M3eCard className='home-hero' variant='filled'>
        <div slot='header' className='home-hero__head'>
          <p className='home-hero__eyebrow'>Material 3 Expressive · Tauri 2</p>
          <M3eHeading variant='display' size='small' level={1}>
            {APP_DISPLAY_NAME}
          </M3eHeading>
        </div>

        <div slot='content' className='home-hero__content'>
          <p className='home-hero__lead'>
            React + Material 3 Expressive + Tauri 的桌面端模板。主题、抽屉导航、路由与 Rust
            命令都接好了，克隆之后可以直接写业务。
          </p>
          <M3eShape className='home-hero__blob' name='flower' aria-hidden='true'>
            <span className='home-hero__blob-content'>
              <M3eIcon name='auto_awesome_motion' />
            </span>
          </M3eShape>
        </div>

        <div slot='actions' className='home-hero__actions'>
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
            variant='text'
            type='button'
            onClick={(): void => {
              void navigate(RouteName.INTEGRATIONS);
            }}
          >
            查看 Tauri 集成
            <M3eIcon slot='trailing-icon' name='chevron_right' aria-hidden='true' />
          </M3eButton>
        </div>
      </M3eCard>

      <section className='page__section'>
        <div className='home-section-head'>
          <M3eHeading variant='title' size='medium' level={2}>
            快捷入口
          </M3eHeading>
          <span className='hint'>三个页面覆盖模板的全部能力</span>
        </div>

        <div className='home-entries'>
          {ENTRIES.map((entry) => (
            <Link key={entry.to} to={entry.to} className='home-entry'>
              <M3eCard variant='filled' className='home-entry__card'>
                <div slot='header' className='home-entry__head'>
                  <span className='home-entry__icon'>
                    <M3eIcon name={entry.icon} aria-hidden='true' />
                  </span>
                  <M3eIcon
                    className='home-entry__chevron'
                    name='chevron_right'
                    aria-hidden='true'
                  />
                </div>
                <div slot='content' className='home-entry__body'>
                  <p className='home-entry__title'>{entry.title}</p>
                  <p className='home-entry__text'>{entry.text}</p>
                </div>
              </M3eCard>
            </Link>
          ))}
        </div>
      </section>

      <section className='page__section'>
        <div className='home-section-head'>
          <M3eHeading variant='title' size='medium' level={2}>
            快速开始
          </M3eHeading>
          <span className='hint'>三条命令跑起来</span>
        </div>

        <M3eList>
          {COMMANDS.map((item, index) => (
            <M3eListItem key={item.command}>
              <span slot='leading' className='home-step'>
                {index + 1}
              </span>
              {item.label}
              <span slot='supporting-text' className='code'>
                {item.command}
              </span>
              <M3eIconButton
                slot='trailing'
                aria-label={`复制命令：${item.command}`}
                onClick={(): void => {
                  void copyCommand(item.command);
                }}
              >
                <M3eIcon name='content_copy' aria-hidden='true' />
              </M3eIconButton>
            </M3eListItem>
          ))}
        </M3eList>
      </section>

      <section className='page__section'>
        <div className='home-section-head'>
          <M3eHeading variant='title' size='medium' level={2}>
            运行环境
          </M3eHeading>
          <span className='hint'>由 app_info 命令返回，浏览器预览时显示占位值</span>
        </div>
        <RuntimeCard />
      </section>
    </div>
  );
};

export default WelcomePage;
