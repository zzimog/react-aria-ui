import type { RefObject } from 'react';
import { createContext } from '@lib/utils';

const MENUBAR_NAME = 'Menubar';
const MENUBAR_MENU_NAME = `${MENUBAR_NAME}.Menu`;

/**
 * Context
 */
type MenubarContextValue = {
  value: string;
};

const [MenubarContext, useMenubarContext] =
  createContext<MenubarContextValue>(MENUBAR_NAME);

/**
 * Menu context
 */
type MenubarMenuContextValue = {
  triggerRef: RefObject<HTMLElement | null>;
  isNested: boolean;
  open: boolean;
  onOpenChange(open: boolean): void;
  onClose(): void;
};

const [MenubarMenuContext, useMenubarMenuContext] =
  createContext<MenubarMenuContextValue>(MENUBAR_MENU_NAME);

export {
  MENUBAR_NAME,
  MENUBAR_MENU_NAME,
  MenubarContext,
  MenubarMenuContext,
  useMenubarContext,
  useMenubarMenuContext,
};
