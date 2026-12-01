import { createContext } from '@lib/utils';

const MENUBAR_NAME = 'Menubar';
const MENUBAR_CONTENT_NAME = `${MENUBAR_NAME}.Content`;

/**
 * Context
 */
type MenubarContextValue = {
  isNested: boolean;
  value: string;
  onValueChange(value: string): void;
};

const [MenubarContext, useMenubarContext] =
  createContext<MenubarContextValue>(MENUBAR_NAME);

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
  MENUBAR_CONTENT_NAME,
  MenubarContext,
  MenubarContentContext,
  useMenubarContext,
  useMenubarContentContext,
};
