import type { RefObject } from 'react';
import { createCollection, createContext } from '@lib/utils';

const MENUBAR_NAME = 'Menubar';
const MENUBAR_MENU_NAME = `${MENUBAR_NAME}.Menu`;
const MENUBAR_CONTENT_NAME = `${MENUBAR_NAME}.Content`;

/**
 * Context
 */
type MenubarContextValue = {
  isKeyboardFocusRef: RefObject<boolean>;
  value: string;
  current: string;
  onValueChange(value: string): void;
  onCurrentChange(current: string): void;
};

const [MenubarContext, useMenubarContext] =
  createContext<MenubarContextValue>(MENUBAR_NAME);

/**
 * Collection
 */
type MenubarItemData = {
  value: string;
  disabled: boolean;
};

const [useMenubarCollectionRoot, useMenubarCollection, MenubarCollectionItem] =
  createCollection<MenubarItemData>(MENUBAR_NAME);

/**
 * Menu context
 */
type MenubarMenuContextValue = {
  value: string;
  onOpenChange(open: boolean): void;
};

const [MenubarMenuContext, useMenubarMenuContext] =
  createContext<MenubarMenuContextValue>(MENUBAR_MENU_NAME);

/**
 * Content context
 */
type MenubarContentContextValue = {
  _?: never;
};

const [MenubarContentContext, useMenubarContentContext] =
  createContext<MenubarContentContextValue>(MENUBAR_CONTENT_NAME);

export {
  MENUBAR_NAME,
  MENUBAR_MENU_NAME,
  MENUBAR_CONTENT_NAME,
  MenubarContext,
  MenubarCollectionItem,
  MenubarMenuContext,
  MenubarContentContext,
  useMenubarContext,
  useMenubarCollectionRoot,
  useMenubarCollection,
  useMenubarMenuContext,
  useMenubarContentContext,
};
