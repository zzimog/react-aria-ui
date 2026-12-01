import { createContext } from '@lib/utils';

const MENUBAR_NAME = 'Menubar';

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

export { MENUBAR_NAME, MenubarContext, useMenubarContext };
