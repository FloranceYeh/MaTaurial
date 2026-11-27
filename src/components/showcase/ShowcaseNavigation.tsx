import type { ReactNode } from 'react';
import { M3eBreadcrumb, M3eBreadcrumbItem } from '@m3e/react/breadcrumb';
import { M3eIcon } from '@m3e/react/icon';
import { M3eList, M3eListItem } from '@m3e/react/list';
import { M3eNavBar, M3eNavItem } from '@m3e/react/nav-bar';
import { M3eNavMenu, M3eNavMenuItem } from '@m3e/react/nav-menu';
import { M3eTab, M3eTabPanel, M3eTabs } from '@m3e/react/tabs';
import { M3eTree, M3eTreeItem } from '@m3e/react/tree';

export const NAVIGATION_ITEMS: ReadonlyArray<{ name: string; tags: string; demo: ReactNode }> = [
  {
    name: 'Tabs',
    tags: 'tabs 选项卡',
    demo: (
      <M3eTabs variant='primary'>
        <M3eTab htmlFor='gallery-tab-one' selected>
          概览
        </M3eTab>
        <M3eTab htmlFor='gallery-tab-two'>细节</M3eTab>
        <M3eTabPanel id='gallery-tab-one'>
          <p className='demo-caption'>概览内容</p>
        </M3eTabPanel>
        <M3eTabPanel id='gallery-tab-two'>
          <p className='demo-caption'>细节内容</p>
        </M3eTabPanel>
      </M3eTabs>
    ),
  },
  {
    name: 'List',
    tags: 'list 列表',
    demo: (
      <M3eList>
        <M3eListItem>
          <M3eIcon slot='leading' name='folder' aria-hidden='true' />
          设计系统
          <span slot='trailing'>12</span>
        </M3eListItem>
        <M3eListItem>
          <M3eIcon slot='leading' name='schedule' aria-hidden='true' />
          发布记录
          <span slot='trailing'>4</span>
        </M3eListItem>
      </M3eList>
    ),
  },
  {
    name: 'Breadcrumb',
    tags: 'breadcrumb 面包屑',
    demo: (
      <M3eBreadcrumb>
        <M3eBreadcrumbItem href='#'>首页</M3eBreadcrumbItem>
        <M3eBreadcrumbItem href='#'>组件</M3eBreadcrumbItem>
        <M3eBreadcrumbItem current='page'>按钮</M3eBreadcrumbItem>
      </M3eBreadcrumb>
    ),
  },
  {
    name: 'Tree',
    tags: 'tree 树',
    demo: (
      <M3eTree>
        <M3eTreeItem open>
          <span slot='label'>设计系统</span>
          <M3eTreeItem selected>
            <span slot='label'>按钮</span>
          </M3eTreeItem>
          <M3eTreeItem>
            <span slot='label'>字体</span>
          </M3eTreeItem>
        </M3eTreeItem>
      </M3eTree>
    ),
  },
  {
    name: 'Nav Bar',
    tags: 'nav-bar 导航栏',
    demo: (
      <M3eNavBar>
        <M3eNavItem selected>
          <M3eIcon slot='icon' name='home' aria-hidden='true' />
          首页
        </M3eNavItem>
        <M3eNavItem>
          <M3eIcon slot='icon' name='widgets' aria-hidden='true' />
          组件
        </M3eNavItem>
        <M3eNavItem>
          <M3eIcon slot='icon' name='info' aria-hidden='true' />
          关于
        </M3eNavItem>
      </M3eNavBar>
    ),
  },
  {
    name: 'Nav Menu',
    tags: 'nav-menu 导航菜单',
    demo: (
      <M3eNavMenu>
        <M3eNavMenuItem selected>
          <M3eIcon slot='icon' name='home' aria-hidden='true' />
          <span slot='label'>首页</span>
        </M3eNavMenuItem>
        <M3eNavMenuItem>
          <M3eIcon slot='icon' name='widgets' aria-hidden='true' />
          <span slot='label'>组件</span>
        </M3eNavMenuItem>
      </M3eNavMenu>
    ),
  },
];
