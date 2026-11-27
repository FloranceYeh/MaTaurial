import type { JSX } from 'react';
import { M3eHeading } from '@m3e/react/heading';
import ShowcaseActions from '@components/showcase/ShowcaseActions';
import ShowcaseFeedback from '@components/showcase/ShowcaseFeedback';
import ShowcaseForms from '@components/showcase/ShowcaseForms';
import ShowcaseSurfaces from '@components/showcase/ShowcaseSurfaces';
import './ShowcasePage.css';

/**
 * 组件展示页。
 *
 * 按"操作 / 输入 / 反馈 / 容器与导航"分组陈列模板里实际可用的 M3E 组件，
 * 每组都是可交互的真实示例，并附一句设计取舍说明。
 */
const ShowcasePage = (): JSX.Element => (
  <div className='page'>
    <header className='showcase-header'>
      <M3eHeading variant='display' size='small' level={1}>
        组件展示
      </M3eHeading>
      <p className='page__lead'>
        下面所有示例都来自 M3E 的 Web Components（通过 @m3e/react
        绑定使用），并且继承当前的配色、密度与动效设置。
        想换颜色或密度，用右上角的外观设置即可，示例会随之变化。
      </p>
    </header>

    <section className='page__section'>
      <div className='showcase-section-head'>
        <M3eHeading variant='headline' size='small' level={2}>
          操作
        </M3eHeading>
        <p className='demo-hint'>按钮、图标按钮与悬浮操作按钮：用强调层级表达动作优先级。</p>
      </div>
      <div className='showcase-demos'>
        <ShowcaseActions />
      </div>
    </section>

    <section className='page__section'>
      <div className='showcase-section-head'>
        <M3eHeading variant='headline' size='small' level={2}>
          输入
        </M3eHeading>
        <p className='demo-hint'>表单控件都带可见标签与提示，状态由 React 持有。</p>
      </div>
      <div className='showcase-demos'>
        <ShowcaseForms />
      </div>
    </section>

    <section className='page__section'>
      <div className='showcase-section-head'>
        <M3eHeading variant='headline' size='small' level={2}>
          反馈
        </M3eHeading>
        <p className='demo-hint'>按持续时间与严重程度选择进度、提示、对话框或骨架屏。</p>
      </div>
      <div className='showcase-demos'>
        <ShowcaseFeedback />
      </div>
    </section>

    <section className='page__section'>
      <div className='showcase-section-head'>
        <M3eHeading variant='headline' size='small' level={2}>
          容器与导航
        </M3eHeading>
        <p className='demo-hint'>卡片、手风琴、列表与选项卡：组织内容层级，而不是制造装饰。</p>
      </div>
      <div className='showcase-demos'>
        <ShowcaseSurfaces />
      </div>
    </section>
  </div>
);

export default ShowcasePage;
