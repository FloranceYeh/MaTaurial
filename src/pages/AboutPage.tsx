import type { JSX } from 'react';
import { M3eCard } from '@m3e/react/card';
import { M3eHeading } from '@m3e/react/heading';
import { M3eIcon } from '@m3e/react/icon';
import { M3eList, M3eListItem } from '@m3e/react/list';
import { isTauri } from '@services/TauriAPI';
import { APP_DISPLAY_NAME } from '@utils/constants';
import './AboutPage.css';

const STACK = [
  { icon: 'code', title: 'React 19', note: '函数组件 + Hooks，StrictMode 开启' },
  { icon: 'palette', title: 'M3E 2.x', note: 'Web Components，配 @m3e/react 绑定' },
  { icon: 'terminal', title: 'Tauri 2', note: 'Rust 宿主、插件与能力清单' },
  { icon: 'bolt', title: 'Vite 8', note: '开发服务器与生产构建' },
  { icon: 'verified', title: 'TypeScript 6', note: '严格模式与路径别名' },
  { icon: 'format_paint', title: 'Prettier 3', note: '统一格式，提交前自动检查' },
] as const;

const PRINCIPLES = [
  {
    icon: 'palette',
    title: '语义色，不写死颜色',
    description:
      '所有颜色都来自 m3e-theme 生成的 --md-sys-color-* 语义角色；切换浅色/深色或品牌种子色时不需要改样式表。',
  },
  {
    icon: 'layers',
    title: '单一导航状态',
    description:
      '抽屉、标题栏与路由共用 destinations 和当前路径，只有一个选中来源，避免多套导航状态互相对不上。',
  },
  {
    icon: 'verified',
    title: '可访问性优先',
    description:
      '导航用真实链接，表单控件都有可见标签，图标按钮都有可访问名称；选中与禁用状态不只靠颜色表达。',
  },
] as const;

/**
 * 关于页：说明技术栈、设计取舍与版本信息。
 */
const AboutPage = (): JSX.Element => (
  <div className='page'>
    <header className='about-header'>
      <M3eHeading variant='display' size='small' level={1}>
        关于 {APP_DISPLAY_NAME}
      </M3eHeading>
      <p className='page__lead'>
        {APP_DISPLAY_NAME} 是一个 React + Material 3 Expressive + Tauri
        的桌面端起始模板：把主题、导航、路由、Rust
        命令和代码规范先接好，让新项目从第一天起就有清晰的骨架。
      </p>
    </header>

    <section className='page__section'>
      <M3eHeading variant='headline' size='small' level={2}>
        技术栈
      </M3eHeading>
      <div className='card-grid'>
        {STACK.map((item) => (
          <M3eCard key={item.title} variant='outlined'>
            <div slot='header' className='about-card__header'>
              <M3eIcon name={item.icon} aria-hidden='true' className='about-card__icon' />
              <M3eHeading variant='title' size='small'>
                {item.title}
              </M3eHeading>
            </div>
            <p slot='content' className='hint'>
              {item.note}
            </p>
          </M3eCard>
        ))}
      </div>
    </section>

    <section className='page__section'>
      <M3eHeading variant='headline' size='small' level={2}>
        设计原则
      </M3eHeading>
      <M3eList>
        {PRINCIPLES.map((item) => (
          <M3eListItem key={item.title}>
            <M3eIcon slot='leading' name={item.icon} aria-hidden='true' />
            {item.title}
            <span slot='supporting-text'>{item.description}</span>
          </M3eListItem>
        ))}
      </M3eList>
    </section>

    <section className='page__section'>
      <M3eHeading variant='headline' size='small' level={2}>
        版本信息
      </M3eHeading>
      <M3eList>
        <M3eListItem>
          <M3eIcon slot='leading' name='layers' aria-hidden='true' />
          应用名称
          <span slot='trailing'>{APP_DISPLAY_NAME}</span>
        </M3eListItem>
        <M3eListItem>
          <M3eIcon slot='leading' name='verified' aria-hidden='true' />
          应用版本
          <span slot='trailing'>{__APP_VERSION__}</span>
        </M3eListItem>
        <M3eListItem>
          <M3eIcon slot='leading' name='computer' aria-hidden='true' />
          运行环境
          <span slot='trailing'>{isTauri() ? 'Tauri 桌面端' : '浏览器预览'}</span>
        </M3eListItem>
      </M3eList>
    </section>
  </div>
);

export default AboutPage;
