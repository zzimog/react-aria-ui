import type { MDXContent } from 'mdx/types';
import { default as DropdownMenu } from './dropdown-menu.mdx';
import { default as Menubar } from './menubar.mdx';

const _ = (title: string, element: MDXContent) => ({
  title,
  element,
  get alias() {
    return title.toLowerCase().replaceAll(' ', '-');
  },
});

export const docs = [
  _('Dropdown Menu', DropdownMenu),
   _('Menubar', Menubar)
];
