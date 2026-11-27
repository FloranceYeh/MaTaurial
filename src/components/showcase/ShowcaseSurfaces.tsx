import type { JSX } from 'react';
import { M3eCard } from '@m3e/react/card';
import { M3eDivider } from '@m3e/react/divider';
import { M3eExpansionPanel, M3eAccordion } from '@m3e/react/expansion-panel';
import { M3eHeading } from '@m3e/react/heading';
import { M3eIcon } from '@m3e/react/icon';
import { M3eList, M3eListItem } from '@m3e/react/list';
import { M3eTab, M3eTabPanel, M3eTabs } from '@m3e/react/tabs';
import DemoBlock from './DemoBlock';

const DOCS = [
  { icon: 'folder', title: '设计系统', support: '10 分钟前更新', trailing: '12 个文件' },
  { icon: 'schedule', title: '发布记录', support: '昨天更新', trailing: '4 个文件' },
  { icon: 'notifications', title: '通知模板', support: '上周更新', trailing: '8 个文件' },
] as const;

/**
 * 容器与导航类组件：卡片、手风琴、列表和选项卡。
 */
const ShowcaseSurfaces = (): JSX.Element => {
  return (
    <>
      <DemoBlock title='卡片' hint='filled、outlined、elevated 表达不同层级；卡片内只放一个主题。'>
        <div className='demo-cards'>
          <M3eCard variant='filled'>
            <M3eHeading slot='header' variant='title' size='small'>
              已填充
            </M3eHeading>
            <p slot='content' className='demo-hint'>
              与其他面板同色，靠留白区分层级。
            </p>
          </M3eCard>
          <M3eCard variant='outlined'>
            <M3eHeading slot='header' variant='title' size='small'>
              已描边
            </M3eHeading>
            <p slot='content' className='demo-hint'>
              低对比边界，适合并列的信息块。
            </p>
          </M3eCard>
          <M3eCard variant='elevated'>
            <M3eHeading slot='header' variant='title' size='small'>
              已抬升
            </M3eHeading>
            <p slot='content' className='demo-hint'>
              用阴影强调可以拖拽或浮起的对象。
            </p>
          </M3eCard>
        </div>
      </DemoBlock>

      <DemoBlock title='手风琴' hint='渐进披露：默认收起，标题清楚说明展开后能得到什么。'>
        <M3eAccordion multi>
          <M3eExpansionPanel>
            <span slot='header'>主题是怎么生成的？</span>
            <p className='demo-hint'>
              先取一个品牌种子色，再由 m3e-theme
              生成整套语义色；切换浅色/深色时重新计算，而不是维护两份色板。
            </p>
          </M3eExpansionPanel>
          <M3eExpansionPanel>
            <span slot='header'>新增页面要改哪些地方？</span>
            <p className='demo-hint'>
              在 src/pages 建页面、在 RouteName 与 destinations
              里登记，外壳的抽屉导航和标题栏会自动跟随。
            </p>
          </M3eExpansionPanel>
        </M3eAccordion>
      </DemoBlock>

      <DemoBlock title='列表' hint='用于可扫读的同级条目；leading 与 trailing 只放有信息量的内容。'>
        <M3eList>
          {DOCS.map((doc) => (
            <M3eListItem key={doc.title}>
              <M3eIcon slot='leading' name={doc.icon} aria-hidden='true' />
              {doc.title}
              <span slot='supporting-text'>{doc.support}</span>
              <span slot='trailing'>{doc.trailing}</span>
            </M3eListItem>
          ))}
        </M3eList>
      </DemoBlock>

      <DemoBlock title='选项卡' hint='同层级的相关视图；每个页签控制一个面板，键盘方向键可切换。'>
        <M3eTabs variant='primary'>
          <M3eTab htmlFor='demo-tab-overview' selected>
            概览
          </M3eTab>
          <M3eTab htmlFor='demo-tab-detail'>细节</M3eTab>
          <M3eTabPanel id='demo-tab-overview'>
            <p className='demo-hint'>概览面板：用一句话说明当前对象是什么、现在处于什么状态。</p>
          </M3eTabPanel>
          <M3eTabPanel id='demo-tab-detail'>
            <p className='demo-hint'>细节面板：只在用户主动切换后再展示更多字段，避免首屏过载。</p>
          </M3eTabPanel>
        </M3eTabs>
        <M3eDivider />
      </DemoBlock>
    </>
  );
};

export default ShowcaseSurfaces;
