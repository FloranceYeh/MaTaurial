import type { JSX, ReactNode } from 'react';
import { M3eDivider } from '@m3e/react/divider';
import { M3eHeading } from '@m3e/react/heading';
import ShowcaseActions from '@components/showcase/ShowcaseActions';
import ShowcaseFeedback from '@components/showcase/ShowcaseFeedback';
import ShowcaseForms from '@components/showcase/ShowcaseForms';
import ShowcaseNavigation from '@components/showcase/ShowcaseNavigation';
import ShowcaseSurfaces from '@components/showcase/ShowcaseSurfaces';
import './ShowcasePage.css';

type CategoryProps = {
  title: string;
  description: string;
  children: ReactNode;
};

/** 一个组件类别：分隔线 + 标题 + 说明 + 该类的组件卡片网格。 */
const Category = ({ title, description, children }: CategoryProps): JSX.Element => (
  <section className='showcase-category'>
    <M3eDivider />
    <div className='showcase-category__head'>
      <M3eHeading variant='title' size='medium' level={2}>
        {title}
      </M3eHeading>
      <p className='hint'>{description}</p>
    </div>
    {children}
  </section>
);

/**
 * 组件展示页。
 *
 * 布局参照 M3E 的组件总览：按类别分区，每类下面用卡片网格陈列组件，
 * 每张卡片上方是可交互预览，下方是组件名与标签名。
 */
const ShowcasePage = (): JSX.Element => (
  <div className='page'>
    <header className='showcase-header'>
      <M3eHeading variant='display' size='small' level={1}>
        组件展示
      </M3eHeading>
      <p className='page__lead'>
        下列组件全部来自 M3E 的 Web Components，通过 @m3e/react
        绑定使用。右上角的外观设置会同时改变这里的配色、密度与动效。
      </p>
    </header>

    <Category title='操作' description='按钮、图标按钮与悬浮操作按钮'>
      <ShowcaseActions />
    </Category>

    <Category title='输入与选择' description='表单字段、下拉、开关、复选框、单选组与滑块'>
      <ShowcaseForms />
    </Category>

    <Category title='沟通与反馈' description='进度、加载、提示、提示条、工具提示与徽标'>
      <ShowcaseFeedback />
    </Category>

    <Category title='容器' description='卡片、展开面板、对话框与分隔线'>
      <ShowcaseSurfaces />
    </Category>

    <Category title='导航与数据' description='选项卡与列表'>
      <ShowcaseNavigation />
    </Category>
  </div>
);

export default ShowcasePage;
