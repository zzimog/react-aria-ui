import type { RefObject } from 'react';
import { createCollection, createContext } from '@lib/utils';

const MENUBAR_NAME = 'Menubar';
const MENUBAR_MENU_NAME = `${MENUBAR_NAME}.Menu`;
const MENUBAR_MENU_CONTENT_NAME = `${MENUBAR_NAME}.MenuContent`;

/**
 * Context
 */
type MenubarContextValue = {
  isOpenRef: RefObject<boolean>;
  value: string;
  onValueChange(value: string): void;
};

const [MenubarContext, useMenubarContext] =
  createContext<MenubarContextValue>(MENUBAR_NAME);

/**
 * Collection
 */
type MenubarItemData = {
  disabled: boolean;
};

const [useMenubarCollectionRoot, useMenubarCollection, MenubarCollectionItem] =
  createCollection<MenubarItemData>(MENUBAR_NAME);

/**
 * Menu context
 */
type MenubarMenuContextValue = {
  open: boolean;
  onOpenChange(open: boolean): void;
};

const [MenubarMenuContext, useMenubarMenuContext] =
  createContext<MenubarMenuContextValue>(MENUBAR_MENU_NAME);

/**
 * Menu content context
 */
type MenubarMenuContentContextValue = {
  _?: never;
};

const [MenubarMenuContentContext, useMenubarMenuContentContext] =
  createContext<MenubarMenuContentContextValue>(MENUBAR_MENU_CONTENT_NAME);

export {
  MENUBAR_NAME,
  MENUBAR_MENU_NAME,
  MENUBAR_MENU_CONTENT_NAME,
  MenubarContext,
  MenubarCollectionItem,
  MenubarMenuContext,
  MenubarMenuContentContext,
  useMenubarContext,
  useMenubarCollectionRoot,
  useMenubarCollection,
  useMenubarMenuContext,
  useMenubarMenuContentContext,
};
