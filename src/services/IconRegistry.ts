/**
 * M3E 图标注册入口。
 *
 * `@m3e/icons` 的每个模块在导入时会调用 `registerIcon()` 把 SVG 写入
 * `m3e-icon` 的注册表，所以这里只做副作用导入。相比加载 Material Symbols
 * 网络字体，SVG 图标可离线使用，桌面端首屏也不会因网络抖动而缺图标。
 *
 * 需要新图标时：确认 `node_modules/@m3e/icons/dist/outlined/<name>.js` 存在，
 * 然后在此追加一行导入即可。
 */

// 导航与外壳
import '@m3e/icons/outlined/rocket_launch';
import '@m3e/icons/outlined/widgets';
import '@m3e/icons/outlined/extension';
import '@m3e/icons/outlined/info';
import '@m3e/icons/outlined/auto_awesome_motion';
import '@m3e/icons/outlined/menu';
import '@m3e/icons/outlined/menu_open';
import '@m3e/icons/outlined/tune';
import '@m3e/icons/outlined/light_mode';
import '@m3e/icons/outlined/dark_mode';

// 欢迎页
import '@m3e/icons/outlined/code';
import '@m3e/icons/outlined/terminal';
import '@m3e/icons/outlined/layers';
import '@m3e/icons/outlined/palette';
import '@m3e/icons/outlined/bolt';
import '@m3e/icons/outlined/shapes';
import '@m3e/icons/outlined/north_east';
import '@m3e/icons/outlined/check_circle';
import '@m3e/icons/outlined/content_copy';

// 组件展示页
import '@m3e/icons/outlined/add';
import '@m3e/icons/outlined/star';
import '@m3e/icons/outlined/chevron_right';
import '@m3e/icons/outlined/arrow_forward';
import '@m3e/icons/outlined/arrow_back';
import '@m3e/icons/outlined/keyboard_arrow_down';
import '@m3e/icons/outlined/home';
import '@m3e/icons/outlined/favorite';
import '@m3e/icons/outlined/delete';
import '@m3e/icons/outlined/mail';
import '@m3e/icons/outlined/edit';
import '@m3e/icons/outlined/search';
import '@m3e/icons/outlined/folder';
import '@m3e/icons/outlined/schedule';
import '@m3e/icons/outlined/notifications';
import '@m3e/icons/outlined/refresh';
import '@m3e/icons/outlined/format_paint';
import '@m3e/icons/outlined/animation';
import '@m3e/icons/outlined/density_medium';
import '@m3e/icons/outlined/text_fields';
import '@m3e/icons/outlined/warning';
import '@m3e/icons/outlined/science';

// 集成页与关于页
import '@m3e/icons/outlined/api';
import '@m3e/icons/outlined/computer';
import '@m3e/icons/outlined/memory';
import '@m3e/icons/outlined/storage';
import '@m3e/icons/outlined/open_in_new';
import '@m3e/icons/outlined/link';
import '@m3e/icons/outlined/verified';
import '@m3e/icons/outlined/public';

export {};
