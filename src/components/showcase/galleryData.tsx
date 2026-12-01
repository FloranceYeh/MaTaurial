import { useRef, useState, type JSX, type ReactNode } from 'react';
import { M3eAppBar } from '@m3e/react/app-bar';
import { M3eAutocomplete } from '@m3e/react/autocomplete';
import { M3eAvatar } from '@m3e/react/avatar';
import { M3eBadge } from '@m3e/react/badge';
import {
  M3eBottomSheet,
  M3eBottomSheetAction,
  M3eBottomSheetTrigger,
} from '@m3e/react/bottom-sheet';
import { M3eBreadcrumb, M3eBreadcrumbItem } from '@m3e/react/breadcrumb';
import { M3eButton } from '@m3e/react/button';
import { M3eButtonGroup } from '@m3e/react/button-group';
import { M3eCalendar } from '@m3e/react/calendar';
import { M3eCallout } from '@m3e/react/callout';
import { M3eCard } from '@m3e/react/card';
import { M3eCarousel, M3eCarouselItem } from '@m3e/react/carousel';
import { M3eCheckbox } from '@m3e/react/checkbox';
import { M3eFilterChip, M3eFilterChipSet } from '@m3e/react/chips';
import { M3eContentPane } from '@m3e/react/content-pane';
import { M3eDateInput } from '@m3e/react/date-input';
import { M3eDatepicker, M3eDatepickerToggle } from '@m3e/react/datepicker';
import { M3eDialog, M3eDialogAction, M3eDialogTrigger } from '@m3e/react/dialog';
import { M3eDivider } from '@m3e/react/divider';
import { M3eDrawerContainer } from '@m3e/react/drawer-container';
import { M3eExpansionPanel } from '@m3e/react/expansion-panel';
import { M3eFab } from '@m3e/react/fab';
import { M3eFabMenu, M3eFabMenuItem, M3eFabMenuTrigger } from '@m3e/react/fab-menu';
import { M3eFormField } from '@m3e/react/form-field';
import { M3eTapGesture } from '@m3e/react/gestures';
import { M3eHeading } from '@m3e/react/heading';
import { M3eIcon } from '@m3e/react/icon';
import { M3eIconButton } from '@m3e/react/icon-button';
import { M3eActionList, M3eList, M3eListAction, M3eListItem } from '@m3e/react/list';
import { M3eLoadingIndicator } from '@m3e/react/loading-indicator';
import { M3eMenu, M3eMenuItem, M3eMenuTrigger } from '@m3e/react/menu';
import { M3eNavBar, M3eNavItem } from '@m3e/react/nav-bar';
import { M3eNavMenu, M3eNavMenuItem } from '@m3e/react/nav-menu';
import { M3eNavRail } from '@m3e/react/nav-rail';
import { M3eOption } from '@m3e/react/option';
import { M3ePaginator } from '@m3e/react/paginator';
import {
  M3eCircularProgressIndicator,
  M3eLinearProgressIndicator,
} from '@m3e/react/progress-indicator';
import { M3eRadio, M3eRadioGroup } from '@m3e/react/radio-group';
import { M3eSearchBar } from '@m3e/react/search';
import { M3eButtonSegment, M3eSegmentedButton } from '@m3e/react/segmented-button';
import { M3eSelect } from '@m3e/react/select';
import { M3eShape } from '@m3e/react/shape';
import { M3eSkeleton } from '@m3e/react/skeleton';
import { M3eSlideGroup } from '@m3e/react/slide-group';
import { M3eSlider, M3eSliderThumb } from '@m3e/react/slider';
import { M3eSplitButton } from '@m3e/react/split-button';
import { M3eSplitPane } from '@m3e/react/split-pane';
import {
  M3eStep,
  M3eStepPanel,
  M3eStepper,
  M3eStepperNext,
  M3eStepperPrevious,
} from '@m3e/react/stepper';
import { M3eSwipeReveal, type M3eSwipeRevealElement } from '@m3e/react/swipe-reveal';
import { M3eSwitch } from '@m3e/react/switch';
import { M3eTab, M3eTabPanel, M3eTabs } from '@m3e/react/tabs';
import { M3eTextareaAutosize } from '@m3e/react/textarea-autosize';
import { M3eTheme } from '@m3e/react/theme';
import { M3eTimepicker, M3eTimepickerToggle } from '@m3e/react/timepicker';
import { M3eToc } from '@m3e/react/toc';
import { M3eToolbar } from '@m3e/react/toolbar';
import { M3eRichTooltip, M3eTooltip } from '@m3e/react/tooltip';
import { M3eTree, M3eTreeItem } from '@m3e/react/tree';
import { notify } from '@services/snackbar';
import { translate } from '@i18n';
import type { MessageKey } from '@i18n';
import { useAppTheme } from '@theme/ThemeProvider';
import '@components/showcase/galleryIcons';

/** 画廊里的一张卡片：示例本身 + 组件名。 */
export type GalleryItem = {
  /** 组件名，同时用于搜索匹配。 */
  name: string;
  /** 需要横向空间的示例占两列。 */
  wide?: boolean;
  /** 卡片里的示例。 */
  content: ReactNode;
};

/** 一个可折叠的组件分类。 */
export type GalleryCategory = {
  id: string;
  titleKey: MessageKey;
  descriptionKey: MessageKey;
  items: readonly GalleryItem[];
};

/** 轮播插画，本地资源，离线可用。 */
const DESTINATIONS = [
  { title: 'Coast', subtitle: 'Follow the ocean breeze', image: '/showcase/coast.svg' },
  { title: 'Forest', subtitle: 'Take the quieter trail', image: '/showcase/forest.svg' },
  { title: 'Mountains', subtitle: 'Find a fresh perspective', image: '/showcase/mountains.svg' },
  { title: 'Desert', subtitle: 'Explore the golden dunes', image: '/showcase/desert.svg' },
  { title: 'City', subtitle: 'Discover somewhere new', image: '/showcase/city.svg' },
  { title: 'Lake', subtitle: 'Slow down by the water', image: '/showcase/lake.svg' },
  { title: 'Night sky', subtitle: 'Stay for the stars', image: '/showcase/night-sky.svg' },
  { title: 'Highlands', subtitle: 'Watch the morning mist', image: '/showcase/highlands.svg' },
] as const;

/**
 * 底部面板示例。放在画廊根部，避免被分类面板的展开动画裁剪。
 */
export const GalleryBottomSheet = (): JSX.Element => (
  <M3eBottomSheet id='gallery-sheet' modal handle hideable detents={['fit', 'half', 'full']}>
    <M3eActionList>
      <M3eListAction>
        <M3eBottomSheetAction>Done</M3eBottomSheetAction>
        <span slot='supporting-text'>Close this preview</span>
      </M3eListAction>
    </M3eActionList>
  </M3eBottomSheet>
);

/** 轻触手势：统计手势结束次数。 */
const GesturePreview = (): JSX.Element => {
  const [taps, setTaps] = useState(0);

  return (
    <>
      <button
        id='gallery-tap'
        className='cursor-pointer rounded-2xl border border-solid border-outline bg-primary-container px-5 py-3.5 text-on-primary-container [font:inherit]'
        type='button'
      >
        Tap me
      </button>
      <M3eTapGesture
        htmlFor='gallery-tap'
        onGesture={(event): void => {
          if (event.detail.phase === 'end') setTaps((count) => count + 1);
        }}
      />
      <span aria-live='polite'>{taps > 0 ? `Taps: ${taps}` : ''}</span>
    </>
  );
};

/** 滑动消除示例。 */
const SwipeRevealPreview = (): JSX.Element => {
  const reveal = useRef<M3eSwipeRevealElement>(null);

  return (
    <>
      <M3eList className='w-full min-w-0' variant='segmented'>
        <M3eSwipeReveal>
          <M3eListItem>Swipe this item</M3eListItem>
          <M3eIconButton slot='trailing' aria-label='Favorite' variant='tonal'>
            <M3eIcon name='favorite' />
          </M3eIconButton>
        </M3eSwipeReveal>
        <M3eSwipeReveal ref={reveal} dismissible='trailing'>
          <M3eListItem>Swipe to dismiss</M3eListItem>
          <M3eIconButton
            slot='trailing'
            aria-label='Dismiss item'
            variant='tonal'
            onClick={(): void => reveal.current?.dismiss('trailing')}
          >
            <M3eIcon name='delete' />
          </M3eIconButton>
        </M3eSwipeReveal>
      </M3eList>
      <M3eButton variant='text' onClick={(): void => reveal.current?.restore()}>
        Reset dismissed item
      </M3eButton>
    </>
  );
};

/** 用当前种子色生成一套配色。 */
const ThemePreview = (): JSX.Element => {
  const { settings } = useAppTheme();

  return (
    <M3eTheme color={settings.color} variant='tonal-spot'>
      <div
        className='flex gap-2 [&_span]:h-[42px] [&_span]:w-[42px] [&_span]:rounded-2xl [&_span]:bg-primary [&_span:nth-child(2)]:bg-secondary [&_span:nth-child(3)]:bg-tertiary'
        aria-hidden='true'
      >
        <span />
        <span />
        <span />
      </div>
    </M3eTheme>
  );
};

const showSnackbar = (): void => notify(translate('showcase.snackbarMessage'));

/**
 * 画廊数据：分类、顺序与示例内容。
 */
export const GALLERY_CATEGORIES: readonly GalleryCategory[] = [
  {
    id: 'actions',
    titleKey: 'showcase.category.actions.title',
    descriptionKey: 'showcase.category.actions.text',
    items: [
      {
        name: 'Button',
        content: (
          <div className='box-border flex min-h-[150px] min-w-0 flex-1 flex-wrap items-center justify-center gap-3 rounded-t-[23px] bg-surface-container-low p-5'>
            <M3eButton variant='filled'>Hello, M3E</M3eButton>
          </div>
        ),
      },
      {
        name: 'Button Group',
        content: (
          <div className='box-border flex min-h-[150px] min-w-0 flex-1 flex-wrap items-center justify-center gap-3 rounded-t-[23px] bg-surface-container-low p-5 flex-col'>
            <M3eButtonGroup>
              <M3eIconButton aria-label='Previous' variant='tonal'>
                <M3eIcon name='arrow_back' />
              </M3eIconButton>
              <M3eIconButton aria-label='Next' variant='tonal'>
                <M3eIcon name='arrow_forward' />
              </M3eIconButton>
              <M3eIconButton aria-label='Add' variant='filled'>
                <M3eIcon name='add' />
              </M3eIconButton>
            </M3eButtonGroup>
            <M3eButtonGroup variant='connected'>
              <M3eIconButton aria-label='Bold' variant='tonal' toggle>
                <M3eIcon name='format_bold' />
              </M3eIconButton>
              <M3eIconButton aria-label='Italic' variant='tonal' toggle>
                <M3eIcon name='format_italic' />
              </M3eIconButton>
              <M3eIconButton aria-label='Underline' variant='tonal' toggle>
                <M3eIcon name='format_underlined' />
              </M3eIconButton>
            </M3eButtonGroup>
          </div>
        ),
      },
      {
        name: 'FAB',
        content: (
          <div className='box-border flex min-h-[150px] min-w-0 flex-1 flex-wrap items-center justify-center gap-3 rounded-t-[23px] bg-surface-container-low p-5'>
            <M3eFab aria-label='Add'>
              <M3eIcon name='add' />
            </M3eFab>
          </div>
        ),
      },
      {
        name: 'FAB Menu',
        content: (
          <div className='box-border flex min-h-[150px] min-w-0 flex-1 flex-wrap items-center justify-center gap-3 rounded-t-[23px] bg-surface-container-low p-5'>
            <M3eFab aria-label='Create'>
              <M3eFabMenuTrigger htmlFor='gallery-fab-menu'>
                <M3eIcon name='edit' />
              </M3eFabMenuTrigger>
            </M3eFab>
            <M3eFabMenu id='gallery-fab-menu'>
              <M3eFabMenuItem>
                <M3eIcon slot='icon' name='mail' />
                Email
              </M3eFabMenuItem>
              <M3eFabMenuItem>
                <M3eIcon slot='icon' name='chat' />
                Message
              </M3eFabMenuItem>
            </M3eFabMenu>
          </div>
        ),
      },
      {
        name: 'Icon Button',
        content: (
          <div className='box-border flex min-h-[150px] min-w-0 flex-1 flex-wrap items-center justify-center gap-3 rounded-t-[23px] bg-surface-container-low p-5'>
            <M3eIconButton aria-label='Favorite' variant='tonal' toggle>
              <M3eIcon name='favorite' />
              <M3eIcon slot='selected' name='favorite' filled />
            </M3eIconButton>
          </div>
        ),
      },
      {
        name: 'Menu',
        content: (
          <div className='box-border flex min-h-[150px] min-w-0 flex-1 flex-wrap items-center justify-center gap-3 rounded-t-[23px] bg-surface-container-low p-5'>
            <M3eButton variant='tonal'>
              <M3eMenuTrigger htmlFor='gallery-menu'>Open menu</M3eMenuTrigger>
            </M3eButton>
            <M3eMenu id='gallery-menu'>
              <M3eMenuItem>First option</M3eMenuItem>
              <M3eMenuItem>Second option</M3eMenuItem>
            </M3eMenu>
          </div>
        ),
      },
      {
        name: 'Split Button',
        content: (
          <div className='box-border flex min-h-[150px] min-w-0 flex-1 flex-wrap items-center justify-center gap-3 rounded-t-[23px] bg-surface-container-low p-5'>
            <M3eSplitButton>
              <M3eButton slot='leading-button' variant='filled'>
                Edit
              </M3eButton>
              <M3eIconButton slot='trailing-button' aria-label='More edit options' variant='filled'>
                <M3eIcon name='keyboard_arrow_down' />
                <M3eMenuTrigger htmlFor='gallery-split-menu' />
              </M3eIconButton>
            </M3eSplitButton>
            <M3eMenu id='gallery-split-menu'>
              <M3eMenuItem>Rename</M3eMenuItem>
              <M3eMenuItem>Duplicate</M3eMenuItem>
            </M3eMenu>
          </div>
        ),
      },
      {
        name: 'Toolbar',
        content: (
          <div className='box-border flex min-h-[150px] min-w-0 flex-1 flex-wrap items-center justify-center gap-3 rounded-t-[23px] bg-surface-container-low p-5'>
            <M3eToolbar variant='standard'>
              <M3eIconButton aria-label='Bold' toggle>
                <M3eIcon name='format_bold' />
              </M3eIconButton>
              <M3eIconButton aria-label='Italic' toggle>
                <M3eIcon name='format_italic' />
              </M3eIconButton>
              <M3eIconButton aria-label='Underline' toggle>
                <M3eIcon name='format_underlined' />
              </M3eIconButton>
            </M3eToolbar>
          </div>
        ),
      },
    ],
  },
  {
    id: 'inputs',
    titleKey: 'showcase.category.inputs.title',
    descriptionKey: 'showcase.category.inputs.text',
    items: [
      {
        name: 'Autocomplete',
        content: (
          <div className='box-border flex min-h-[150px] min-w-0 flex-1 flex-wrap items-center justify-center gap-3 rounded-t-[23px] bg-surface-container-low p-5'>
            <M3eFormField className='w-full min-w-0' variant='outlined'>
              <label slot='label' htmlFor='gallery-fruit'>
                Fruit
              </label>
              <input id='gallery-fruit' />
            </M3eFormField>
            <M3eAutocomplete htmlFor='gallery-fruit'>
              <M3eOption>Apple</M3eOption>
              <M3eOption>Orange</M3eOption>
              <M3eOption>Banana</M3eOption>
            </M3eAutocomplete>
          </div>
        ),
      },
      {
        name: 'Checkbox',
        content: (
          <div className='box-border flex min-h-[150px] min-w-0 flex-1 flex-wrap items-center justify-center gap-3 rounded-t-[23px] bg-surface-container-low p-5'>
            <label className='inline-flex select-none items-center gap-2'>
              <M3eCheckbox aria-label='Keep me updated' checked /> Keep me updated
            </label>
          </div>
        ),
      },
      {
        name: 'Chips',
        content: (
          <div className='box-border flex min-h-[150px] min-w-0 flex-1 flex-wrap items-center justify-center gap-3 rounded-t-[23px] bg-surface-container-low p-5'>
            <M3eFilterChipSet aria-label='Interests'>
              <M3eFilterChip selected>Design</M3eFilterChip>
              <M3eFilterChip>Code</M3eFilterChip>
            </M3eFilterChipSet>
          </div>
        ),
      },
      {
        name: 'Date Input',
        content: (
          <div className='box-border flex min-h-[150px] min-w-0 flex-1 flex-wrap items-center justify-center gap-3 rounded-t-[23px] bg-surface-container-low p-5'>
            <M3eFormField className='w-full min-w-0' variant='outlined'>
              <label slot='label' htmlFor='gallery-date'>
                Date
              </label>
              <M3eDateInput id='gallery-date' />
            </M3eFormField>
          </div>
        ),
      },
      {
        name: 'Datepicker',
        content: (
          <div className='box-border flex min-h-[150px] min-w-0 flex-1 flex-wrap items-center justify-center gap-3 rounded-t-[23px] bg-surface-container-low p-5'>
            <M3eFormField className='w-full min-w-0' variant='outlined'>
              <label slot='label' htmlFor='gallery-datepicker-input'>
                Choose a date
              </label>
              <M3eDateInput id='gallery-datepicker-input' />
              <M3eIconButton slot='suffix' aria-label='Open calendar'>
                <M3eIcon name='calendar_today' />
                <M3eDatepickerToggle htmlFor='gallery-datepicker' />
              </M3eIconButton>
            </M3eFormField>
            <M3eDatepicker
              id='gallery-datepicker'
              htmlFor='gallery-datepicker-input'
              variant='auto'
            />
          </div>
        ),
      },
      {
        name: 'Form Field',
        content: (
          <div className='box-border flex min-h-[150px] min-w-0 flex-1 flex-wrap items-center justify-center gap-3 rounded-t-[23px] bg-surface-container-low p-5'>
            <M3eFormField className='w-full min-w-0' variant='outlined'>
              <label slot='label' htmlFor='gallery-name'>
                Your name
              </label>
              <input id='gallery-name' placeholder='Type here' />
            </M3eFormField>
          </div>
        ),
      },
      {
        name: 'Radio Group',
        content: (
          <div className='box-border flex min-h-[150px] min-w-0 flex-1 flex-wrap items-center justify-center gap-3 rounded-t-[23px] bg-surface-container-low p-5'>
            <M3eRadioGroup className='flex gap-3' aria-label='Pick a view'>
              <label className='inline-flex select-none items-center gap-2'>
                <M3eRadio value='list' aria-label='List' checked /> List
              </label>
              <label className='inline-flex select-none items-center gap-2'>
                <M3eRadio value='grid' aria-label='Grid' /> Grid
              </label>
            </M3eRadioGroup>
          </div>
        ),
      },
      {
        name: 'Search',
        content: (
          <div className='box-border flex min-h-[150px] min-w-0 flex-1 flex-wrap items-center justify-center gap-3 rounded-t-[23px] bg-surface-container-low p-5'>
            <M3eSearchBar className='w-full min-w-0' clearable>
              <M3eIcon name='search' slot='leading' />
              <input slot='input' aria-label='Search' placeholder='Search...' />
            </M3eSearchBar>
          </div>
        ),
      },
      {
        name: 'Segmented Button',
        content: (
          <div className='box-border flex min-h-[150px] min-w-0 flex-1 flex-wrap items-center justify-center-safe gap-3 rounded-t-[23px] bg-surface-container-low p-5 overflow-x-auto [&>*]:flex-none'>
            <M3eSegmentedButton aria-label='View'>
              <M3eButtonSegment checked>Day</M3eButtonSegment>
              <M3eButtonSegment>Week</M3eButtonSegment>
              <M3eButtonSegment>Month</M3eButtonSegment>
            </M3eSegmentedButton>
          </div>
        ),
      },
      {
        name: 'Select',
        content: (
          <div className='box-border flex min-h-[150px] min-w-0 flex-1 flex-wrap items-center justify-center gap-3 rounded-t-[23px] bg-surface-container-low p-5'>
            <M3eFormField className='w-full min-w-0' variant='outlined'>
              <label slot='label' htmlFor='gallery-select'>
                Favorite fruit
              </label>
              <M3eSelect id='gallery-select' aria-label='Favorite fruit'>
                <M3eOption>Apple</M3eOption>
                <M3eOption>Orange</M3eOption>
                <M3eOption>Banana</M3eOption>
              </M3eSelect>
            </M3eFormField>
          </div>
        ),
      },
      {
        name: 'Slider',
        content: (
          <div className='box-border flex min-h-[150px] min-w-0 flex-1 flex-wrap items-center justify-center gap-3 rounded-t-[23px] bg-surface-container-low p-5'>
            <M3eSlider className='w-full min-w-0'>
              <M3eSliderThumb value={40} aria-label='Volume' />
            </M3eSlider>
          </div>
        ),
      },
      {
        name: 'Switch',
        content: (
          <div className='box-border flex min-h-[150px] min-w-0 flex-1 flex-wrap items-center justify-center gap-3 rounded-t-[23px] bg-surface-container-low p-5'>
            <label className='inline-flex select-none items-center gap-2'>
              <M3eSwitch aria-label='Notifications' checked /> Notifications
            </label>
          </div>
        ),
      },
      {
        name: 'Textarea Autosize',
        content: (
          <div className='box-border flex min-h-[150px] min-w-0 flex-1 flex-wrap items-center justify-center gap-3 rounded-t-[23px] bg-surface-container-low p-5'>
            <M3eFormField className='w-full min-w-0' variant='outlined'>
              <label slot='label' htmlFor='gallery-textarea'>
                Notes
              </label>
              <textarea id='gallery-textarea' rows={2} placeholder='Write something'></textarea>
            </M3eFormField>
            <M3eTextareaAutosize htmlFor='gallery-textarea' />
          </div>
        ),
      },
      {
        name: 'Timepicker',
        content: (
          <div className='box-border flex min-h-[150px] min-w-0 flex-1 flex-wrap items-center justify-center gap-3 rounded-t-[23px] bg-surface-container-low p-5'>
            <M3eFormField className='w-full min-w-0' variant='outlined'>
              <label slot='label' htmlFor='gallery-time'>
                Choose a time
              </label>
              <M3eDateInput id='gallery-time' type='time' />
              <M3eIconButton slot='suffix' aria-label='Open time picker'>
                <M3eIcon name='schedule' />
                <M3eTimepickerToggle htmlFor='gallery-timepicker' />
              </M3eIconButton>
            </M3eFormField>
            <M3eTimepicker id='gallery-timepicker' htmlFor='gallery-time' variant='auto' />
          </div>
        ),
      },
    ],
  },
  {
    id: 'navigation',
    titleKey: 'showcase.category.navigation.title',
    descriptionKey: 'showcase.category.navigation.text',
    items: [
      {
        name: 'App Bar',
        content: (
          <div className='box-border flex min-h-[150px] min-w-0 flex-1 flex-wrap items-center justify-center gap-3 rounded-t-[23px] bg-surface-container-low p-5'>
            <M3eAppBar className='w-full min-w-0'>
              <M3eIconButton slot='leading' aria-label='Menu'>
                <M3eIcon name='menu' />
              </M3eIconButton>
              <span slot='title'>My app</span>
            </M3eAppBar>
          </div>
        ),
      },
      {
        name: 'Breadcrumb',
        content: (
          <div className='box-border flex min-h-[150px] min-w-0 flex-1 flex-wrap items-center justify-center-safe gap-3 rounded-t-[23px] bg-surface-container-low p-5 overflow-x-auto [&>*]:flex-none'>
            <M3eBreadcrumb>
              <M3eBreadcrumbItem>Home</M3eBreadcrumbItem>
              <M3eBreadcrumbItem>Projects</M3eBreadcrumbItem>
              <M3eBreadcrumbItem>Design</M3eBreadcrumbItem>
            </M3eBreadcrumb>
          </div>
        ),
      },
      {
        name: 'Nav Bar',
        content: (
          <div className='box-border flex min-h-[150px] min-w-0 flex-1 flex-wrap items-center justify-center gap-3 rounded-t-[23px] bg-surface-container-low p-5'>
            <M3eNavBar className='w-full min-w-0' mode='compact'>
              <M3eNavItem selected>
                <M3eIcon slot='icon' name='home' />
                Home
              </M3eNavItem>
              <M3eNavItem>
                <M3eIcon slot='icon' name='search' />
                Search
              </M3eNavItem>
            </M3eNavBar>
          </div>
        ),
      },
      {
        name: 'Nav Menu',
        content: (
          <div className='box-border flex min-h-[150px] min-w-0 flex-1 flex-wrap items-center justify-center gap-3 rounded-t-[23px] bg-surface-container-low p-5'>
            <M3eNavMenu className='w-full min-w-0'>
              <M3eNavMenuItem selected>
                <M3eIcon slot='icon' name='home' />
                <span slot='label'>Home</span>
              </M3eNavMenuItem>
              <M3eNavMenuItem>
                <M3eIcon slot='icon' name='favorite' />
                <span slot='label'>Favorites</span>
              </M3eNavMenuItem>
            </M3eNavMenu>
          </div>
        ),
      },
      {
        name: 'Nav Rail',
        content: (
          <div className='box-border flex min-h-[150px] min-w-0 flex-1 flex-wrap items-center justify-center gap-3 rounded-t-[23px] bg-surface-container-low p-5'>
            <M3eNavRail className='h-[170px] [--m3e-nav-rail-top-space:0px]'>
              <M3eNavItem selected>
                <M3eIcon slot='icon' name='home' />
                Home
              </M3eNavItem>
              <M3eNavItem>
                <M3eIcon slot='icon' name='favorite' />
                Favorites
              </M3eNavItem>
            </M3eNavRail>
          </div>
        ),
      },
      {
        name: 'Paginator',
        wide: true,
        content: (
          <div className='box-border flex min-h-[150px] min-w-0 flex-1 flex-wrap items-center justify-center-safe gap-3 rounded-t-[23px] bg-surface-container-low p-5 overflow-x-auto [&>*]:flex-none'>
            <M3ePaginator
              className='w-full min-w-[440px]'
              length={100}
              aria-label='Example pages'
            />
          </div>
        ),
      },
      {
        name: 'Stepper',
        wide: true,
        content: (
          <div className='box-border flex min-h-[150px] min-w-0 flex-1 flex-wrap items-center justify-center gap-3 rounded-t-[23px] bg-surface-container-low p-5'>
            <M3eStepper className='w-full min-w-0'>
              <M3eStep htmlFor='gallery-step-one'>Choose</M3eStep>
              <M3eStep htmlFor='gallery-step-two'>Done</M3eStep>
              <M3eStepPanel id='gallery-step-one'>
                Start here.
                <div slot='actions'>
                  <M3eButton>
                    <M3eStepperNext>Next</M3eStepperNext>
                  </M3eButton>
                </div>
              </M3eStepPanel>
              <M3eStepPanel id='gallery-step-two'>
                All set!
                <div slot='actions'>
                  <M3eButton>
                    <M3eStepperPrevious>Back</M3eStepperPrevious>
                  </M3eButton>
                </div>
              </M3eStepPanel>
            </M3eStepper>
          </div>
        ),
      },
      {
        name: 'Tabs',
        content: (
          <div className='box-border flex min-h-[150px] min-w-0 flex-1 flex-wrap items-center justify-center gap-3 rounded-t-[23px] bg-surface-container-low p-5'>
            <M3eTabs className='w-full min-w-0' variant='primary'>
              <M3eTab selected htmlFor='gallery-tab-photos'>
                <M3eIcon slot='icon' name='photo' />
                Photos
              </M3eTab>
              <M3eTab htmlFor='gallery-tab-video'>
                <M3eIcon slot='icon' name='videocam' />
                Video
              </M3eTab>
              <M3eTabPanel id='gallery-tab-photos'>Photos</M3eTabPanel>
              <M3eTabPanel id='gallery-tab-video'>Videos</M3eTabPanel>
            </M3eTabs>
          </div>
        ),
      },
      {
        name: 'Table of Contents',
        content: (
          <div className='box-border flex min-h-[150px] min-w-0 flex-1 flex-wrap items-start justify-center gap-3 rounded-t-[23px] bg-surface-container-low p-5 [&_m3e-toc]:w-full [&_h4]:m-0 [&_h4]:mb-2 [&_h4]:text-[0.875rem]'>
            <M3eToc htmlFor='gallery-toc-content'>
              <span slot='title'>On this page</span>
            </M3eToc>
            <div
              id='gallery-toc-content'
              className='app-scrollbar box-border h-40 w-full overflow-y-auto rounded-xl bg-surface-container-lowest p-3 [&_section]:min-h-[136px] [&_p]:m-0 [&_p]:text-[0.875rem]'
              role='region'
              aria-label='Example content'
              tabIndex={0}
            >
              <section>
                <h4 id='gallery-toc-first'>Overview</h4>
                <p>Start here for a quick introduction.</p>
              </section>
              <section>
                <h4 id='gallery-toc-second'>Details</h4>
                <p>Find more information in this section.</p>
              </section>
              <section>
                <h4 id='gallery-toc-third'>Next steps</h4>
                <p>Keep exploring to learn more.</p>
              </section>
            </div>
          </div>
        ),
      },
      {
        name: 'Tree',
        content: (
          <div className='box-border flex min-h-[150px] min-w-0 flex-1 flex-wrap items-center justify-center gap-3 rounded-t-[23px] bg-surface-container-low p-5'>
            <M3eTree className='w-full min-w-0'>
              <M3eTreeItem open>
                <span slot='label'>Projects</span>
                <M3eTreeItem>
                  <span slot='label'>Design</span>
                </M3eTreeItem>
                <M3eTreeItem>
                  <span slot='label'>Development</span>
                </M3eTreeItem>
              </M3eTreeItem>
            </M3eTree>
          </div>
        ),
      },
    ],
  },
  {
    id: 'content',
    titleKey: 'showcase.category.content.title',
    descriptionKey: 'showcase.category.content.text',
    items: [
      {
        name: 'Avatar',
        content: (
          <div className='box-border flex min-h-[150px] min-w-0 flex-1 flex-wrap items-center justify-center gap-3 rounded-t-[23px] bg-surface-container-low p-5'>
            <M3eAvatar>AB</M3eAvatar>
            <M3eAvatar>
              <M3eIcon name='person' />
            </M3eAvatar>
          </div>
        ),
      },
      {
        name: 'Calendar',
        wide: true,
        content: (
          <div className='box-border flex min-h-[150px] min-w-0 flex-1 flex-wrap items-center justify-center-safe gap-3 rounded-t-[23px] bg-surface-container-low p-5 overflow-x-auto [&_m3e-calendar]:flex-none'>
            <M3eCalendar aria-label='Example calendar' />
          </div>
        ),
      },
      {
        name: 'Card',
        content: (
          <div className='box-border flex min-h-[150px] min-w-0 flex-1 flex-wrap items-center justify-center gap-3 rounded-t-[23px] bg-surface-container-low p-5'>
            <M3eCard variant='filled'>
              <M3eHeading slot='header' variant='title' size='medium'>
                A little note
              </M3eHeading>
              <div slot='content'>A place for your content.</div>
            </M3eCard>
          </div>
        ),
      },
      {
        name: 'Carousel',
        wide: true,
        content: (
          <div className='box-border flex min-h-[150px] min-w-0 flex-1 flex-wrap items-center justify-center gap-3 rounded-t-[23px] bg-surface-container-low p-5'>
            <M3eCarousel
              className='[--m3e-carousel-height:12rem] [--m3e-carousel-min-height:12rem] [--m3e-carousel-item-width:186px] [--m3e-carousel-item-title-font-size:1rem] [--m3e-carousel-item-subtitle-font-size:0.875rem] [--m3e-carousel-item-scrim-opacity:0.65] w-full min-w-0'
              variant='multi-browse'
              aria-label='Explore destinations'
            >
              {DESTINATIONS.map((destination) => (
                <M3eCarouselItem key={destination.title}>
                  <img src={destination.image} alt='' loading='lazy' />
                  <span slot='title'>{destination.title}</span>
                  <span slot='subtitle'>{destination.subtitle}</span>
                </M3eCarouselItem>
              ))}
            </M3eCarousel>
          </div>
        ),
      },
      {
        name: 'Content Pane',
        content: (
          <div className='box-border flex min-h-[150px] min-w-0 flex-1 flex-wrap items-center justify-center gap-3 rounded-t-[23px] bg-surface-container-low p-5'>
            <M3eContentPane className='h-[130px] w-full'>
              <M3eHeading variant='title' size='medium'>
                A content pane
              </M3eHeading>
              <p>A scrollable space for content.</p>
            </M3eContentPane>
          </div>
        ),
      },
      {
        name: 'Divider',
        content: (
          <div className='box-border flex min-h-[150px] min-w-0 flex-1 flex-wrap items-center justify-center gap-3 rounded-t-[23px] bg-surface-container-low p-5'>
            <M3eList className='w-full min-w-0'>
              <M3eListItem>First item</M3eListItem>
              <M3eDivider />
              <M3eListItem>Second item</M3eListItem>
            </M3eList>
          </div>
        ),
      },
      {
        name: 'Drawer Container',
        wide: true,
        content: (
          <div className='box-border flex min-h-[150px] min-w-0 flex-1 flex-wrap items-center justify-center gap-3 rounded-t-[23px] bg-surface-container-low p-5'>
            <M3eDrawerContainer className='h-[130px] w-full [&>div]:box-border [&>div]:p-4' start>
              <div slot='start'>Drawer</div>
              <div>Content</div>
            </M3eDrawerContainer>
          </div>
        ),
      },
      {
        name: 'Expansion Panel',
        content: (
          <div className='box-border flex min-h-[150px] min-w-0 flex-1 flex-wrap items-center justify-center gap-3 rounded-t-[23px] bg-surface-container-low p-5'>
            <M3eExpansionPanel className='w-full min-w-0 [--m3e-expansion-header-collapsed-height:initial] [--m3e-expansion-header-expanded-height:initial]'>
              <span slot='header'>More details</span>
              There is more to explore.
            </M3eExpansionPanel>
          </div>
        ),
      },
      {
        name: 'Heading',
        content: (
          <div className='box-border flex min-h-[150px] min-w-0 flex-1 flex-wrap items-center justify-center gap-3 rounded-t-[23px] bg-surface-container-low p-5'>
            <M3eHeading variant='headline' size='small'>
              Make an impression.
            </M3eHeading>
          </div>
        ),
      },
      {
        name: 'Icon',
        content: (
          <div className='box-border flex min-h-[150px] min-w-0 flex-1 flex-wrap items-center justify-center gap-3 rounded-t-[23px] bg-surface-container-low p-5'>
            <M3eIcon name='favorite' filled />
            <M3eIcon name='palette' />
            <M3eIcon name='star_shine' />
          </div>
        ),
      },
      {
        name: 'List',
        content: (
          <div className='box-border flex min-h-[150px] min-w-0 flex-1 flex-wrap items-center justify-center gap-3 rounded-t-[23px] bg-surface-container-low p-5'>
            <M3eList className='w-full min-w-0' variant='segmented'>
              <M3eListItem>
                <M3eIcon slot='leading' name='folder' />
                Projects
                <span slot='supporting-text'>All your work in one place</span>
              </M3eListItem>
              <M3eListItem>
                <M3eIcon slot='leading' name='description' />
                Notes
                <span slot='supporting-text'>Ideas and inspiration</span>
              </M3eListItem>
            </M3eList>
          </div>
        ),
      },
      {
        name: 'Shape',
        content: (
          <div className='box-border flex min-h-[150px] min-w-0 flex-1 flex-wrap items-center justify-center gap-3 rounded-t-[23px] bg-surface-container-low p-5'>
            <M3eShape className='h-16 w-16' name='8-leaf-clover' />
            <M3eShape className='h-16 w-16' name='12-sided-cookie' />
          </div>
        ),
      },
      {
        name: 'Slide Group',
        content: (
          <div className='box-border flex min-h-[150px] min-w-0 flex-1 flex-wrap items-center justify-center gap-3 rounded-t-[23px] bg-surface-container-low p-5'>
            <M3eSlideGroup className='[&>div]:grid [&>div]:h-14 [&>div]:w-20 [&>div]:flex-none [&>div]:place-items-center [&>div]:rounded-2xl [&>div]:bg-secondary-container [&>div]:text-on-secondary-container w-full min-w-0'>
              <div>One</div>
              <div>Two</div>
              <div>Three</div>
              <div>Four</div>
              <div>Five</div>
            </M3eSlideGroup>
          </div>
        ),
      },
      {
        name: 'Split Pane',
        content: (
          <div className='box-border flex min-h-[150px] min-w-0 flex-1 flex-wrap items-center justify-center gap-3 rounded-t-[23px] bg-surface-container-low p-5'>
            <M3eSplitPane className='h-[130px] w-full [&>div]:box-border [&>div]:p-4' value={50}>
              <div slot='start'>Start</div>
              <div slot='end'>End</div>
            </M3eSplitPane>
          </div>
        ),
      },
      {
        name: 'Theme',
        content: (
          <div className='box-border flex min-h-[150px] min-w-0 flex-1 flex-wrap items-center justify-center gap-3 rounded-t-[23px] bg-surface-container-low p-5'>
            <ThemePreview />
          </div>
        ),
      },
    ],
  },
  {
    id: 'feedback',
    titleKey: 'showcase.category.feedback.title',
    descriptionKey: 'showcase.category.feedback.text',
    items: [
      {
        name: 'Badge',
        content: (
          <div className='box-border flex min-h-[150px] min-w-0 flex-1 flex-wrap items-center justify-center gap-3 rounded-t-[23px] bg-surface-container-low p-5'>
            <M3eBadge size='small'>3</M3eBadge>
            <M3eBadge size='large'>New</M3eBadge>
          </div>
        ),
      },
      {
        name: 'Bottom Sheet',
        content: (
          <div className='box-border flex min-h-[150px] min-w-0 flex-1 flex-wrap items-center justify-center gap-3 rounded-t-[23px] bg-surface-container-low p-5'>
            <M3eButton variant='tonal'>
              <M3eBottomSheetTrigger htmlFor='gallery-sheet'>Open sheet</M3eBottomSheetTrigger>
            </M3eButton>
          </div>
        ),
      },
      {
        name: 'Callout',
        content: (
          <div className='box-border flex min-h-[150px] min-w-0 flex-1 flex-wrap items-center justify-center gap-3 rounded-t-[23px] bg-surface-container-low p-5'>
            <M3eCallout className='w-full min-w-0'>
              <M3eIcon slot='icon' name='info' />
              <span slot='label'>Good to know</span>A helpful message goes here.
            </M3eCallout>
          </div>
        ),
      },
      {
        name: 'Dialog',
        content: (
          <div className='box-border flex min-h-[150px] min-w-0 flex-1 flex-wrap items-center justify-center gap-3 rounded-t-[23px] bg-surface-container-low p-5'>
            <M3eButton variant='tonal'>
              <M3eDialogTrigger htmlFor='gallery-dialog'>Open dialog</M3eDialogTrigger>
            </M3eButton>
            <M3eDialog id='gallery-dialog' dismissible>
              <span slot='header'>Hello there</span>
              This is a live dialog preview.
              <div slot='actions' className='flex justify-end'>
                <M3eButton>
                  <M3eDialogAction>Close</M3eDialogAction>
                </M3eButton>
              </div>
            </M3eDialog>
          </div>
        ),
      },
      {
        name: 'Loading Indicator',
        content: (
          <div className='box-border flex min-h-[150px] min-w-0 flex-1 flex-wrap items-center justify-center gap-3 rounded-t-[23px] bg-surface-container-low p-5'>
            <M3eLoadingIndicator aria-label='Loading' />
            <M3eLoadingIndicator variant='contained' aria-label='Loading' />
          </div>
        ),
      },
      {
        name: 'Progress Indicator',
        content: (
          <div className='box-border flex min-h-[150px] min-w-0 flex-1 flex-wrap items-center justify-center gap-3 rounded-t-[23px] bg-surface-container-low p-5'>
            <M3eCircularProgressIndicator variant='wavy' indeterminate aria-label='Loading' />
            <M3eLinearProgressIndicator
              className='w-full min-w-0'
              variant='wavy'
              value={65}
              aria-label='65 percent complete'
            />
          </div>
        ),
      },
      {
        name: 'Skeleton',
        content: (
          <div className='box-border flex min-h-[150px] min-w-0 flex-1 flex-wrap items-center justify-center gap-3 rounded-t-[23px] bg-surface-container-low p-5'>
            <M3eSkeleton className='w-full'>
              <M3eCard>
                <div slot='content'>Loading content</div>
              </M3eCard>
            </M3eSkeleton>
          </div>
        ),
      },
      {
        name: 'Snackbar',
        content: (
          <div className='box-border flex min-h-[150px] min-w-0 flex-1 flex-wrap items-center justify-center gap-3 rounded-t-[23px] bg-surface-container-low p-5'>
            <M3eButton variant='tonal' onClick={showSnackbar}>
              Show message
            </M3eButton>
          </div>
        ),
      },
      {
        name: 'Tooltip',
        content: (
          <div className='box-border flex min-h-[150px] min-w-0 flex-1 flex-wrap items-center justify-center gap-3 rounded-t-[23px] bg-surface-container-low p-5'>
            <M3eIconButton
              id='gallery-tooltip-button'
              aria-label='Helpful information'
              variant='tonal'
            >
              <M3eIcon name='info' />
            </M3eIconButton>
            <M3eTooltip htmlFor='gallery-tooltip-button'>Helpful information</M3eTooltip>
            <M3eIconButton
              id='gallery-rich-tooltip-button'
              aria-label='Settings information'
              variant='tonal'
            >
              <M3eIcon name='settings' />
            </M3eIconButton>
            <M3eRichTooltip htmlFor='gallery-rich-tooltip-button'>
              <span slot='subhead'>Make it yours</span>
              Adjust settings to personalize your experience.
            </M3eRichTooltip>
          </div>
        ),
      },
    ],
  },
  {
    id: 'interaction',
    titleKey: 'showcase.category.interaction.title',
    descriptionKey: 'showcase.category.interaction.text',
    items: [
      {
        name: 'Gestures',
        content: (
          <div className='box-border flex min-h-[150px] min-w-0 flex-1 flex-wrap items-center justify-center gap-3 rounded-t-[23px] bg-surface-container-low p-5'>
            <GesturePreview />
          </div>
        ),
      },
      {
        name: 'Swipe Reveal',
        content: (
          <div className='box-border flex min-h-[150px] min-w-0 flex-1 flex-wrap items-center justify-center gap-3 rounded-t-[23px] bg-surface-container-low p-5'>
            <SwipeRevealPreview />
          </div>
        ),
      },
    ],
  },
];

/** 组件总数，用于搜索框为空时的文案。 */
export const GALLERY_ITEM_COUNT = GALLERY_CATEGORIES.reduce(
  (total, category) => total + category.items.length,
  0,
);

/**
 * 中文检索词。卡片标题保留英文组件名，搜索时额外匹配这里。
 */
const KEYWORDS: Readonly<Record<string, string>> = {
  Button: '按钮',
  'Button Group': '按钮组',
  FAB: '悬浮按钮 fab',
  'FAB Menu': '悬浮菜单 fab',
  'Icon Button': '图标按钮',
  Menu: '菜单',
  'Split Button': '分体按钮 拆分按钮',
  Toolbar: '工具栏',
  Autocomplete: '自动完成 自动补全 联想',
  Checkbox: '复选框 勾选',
  Chips: '标签 纸片',
  'Date Input': '日期输入',
  Datepicker: '日期选择 日历',
  'Form Field': '表单字段 输入框',
  'Radio Group': '单选组 单选',
  Search: '搜索',
  'Segmented Button': '分段按钮 分段',
  Select: '选择器 下拉',
  Slider: '滑块',
  Switch: '开关',
  'Textarea Autosize': '多行文本 自适应文本域',
  Timepicker: '时间选择',
  'App Bar': '顶栏 标题栏',
  Breadcrumb: '面包屑',
  'Nav Bar': '导航栏',
  'Nav Menu': '导航菜单',
  'Nav Rail': '导航轨',
  Paginator: '分页器 分页',
  Stepper: '步骤 步骤条',
  Tabs: '标签页 选项卡',
  'Table of Contents': '目录 大纲',
  Tree: '树 树形',
  Avatar: '头像',
  Calendar: '日历',
  Card: '卡片',
  Carousel: '轮播',
  'Content Pane': '内容窗格',
  Divider: '分割线 分隔线',
  'Drawer Container': '抽屉',
  'Expansion Panel': '展开面板 折叠面板',
  Heading: '标题',
  Icon: '图标',
  List: '列表',
  Shape: '形状',
  'Slide Group': '滑动组 横向滑动',
  'Split Pane': '分栏 分割面板',
  Theme: '主题 配色',
  Badge: '徽标 角标 标记',
  'Bottom Sheet': '底部面板 底栏',
  Callout: '提示条 提示',
  Dialog: '对话框 弹窗',
  'Loading Indicator': '加载 载入',
  'Progress Indicator': '进度 进度条',
  Skeleton: '骨架屏 占位',
  Snackbar: '轻提示 消息条',
  Tooltip: '工具提示 气泡提示',
  Gestures: '手势 轻触',
  'Swipe Reveal': '滑动 侧滑',
};

/** 英文名或中文说法命中即为匹配。 */
export const matchesGalleryItem = (item: GalleryItem, keyword: string): boolean =>
  item.name.toLowerCase().includes(keyword) ||
  (KEYWORDS[item.name]?.toLowerCase().includes(keyword) ?? false);

/** 按关键词过滤分类，关键词为空时返回全部。 */
export const filterGallery = (query: string): readonly GalleryCategory[] => {
  const keyword = query.trim().toLowerCase();
  if (!keyword) return GALLERY_CATEGORIES;

  return GALLERY_CATEGORIES.map((category) => ({
    ...category,
    items: category.items.filter((item) => matchesGalleryItem(item, keyword)),
  })).filter((category) => category.items.length > 0);
};

/** 命中的组件数量。 */
export const countMatches = (query: string): number =>
  filterGallery(query).reduce((total, category) => total + category.items.length, 0);
