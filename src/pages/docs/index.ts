import { default as DropdownMenu } from './dropdown-menu.mdx';
import { default as Menubar } from './menubar.mdx';
import { default as Popover } from './popover.mdx';

const pages = [
  ['Dropdown Menu', DropdownMenu],
  ['Menubar', Menubar],
  ['Popover', Popover],
] as const;

export const docs = pages.map(([title, element]) => ({
  title,
  element,
  get alias() {
    return title.toLowerCase().replaceAll(' ', '-');
  },
}));
