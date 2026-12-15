import type { RefObject } from 'react';
import { createContext } from '@lib/utils';

const NAVIGATION_MENU_NAME = 'NavigationMenu';
const NAVIGATION_MENU_MENU_NAME = `${NAVIGATION_MENU_NAME}.Menu`;

/**
 * Menu context
 */
type NavigationMenuMenuContextValue = {
  contentRef: RefObject<HTMLElement | null>;
  open: boolean;
  onOpenChange(open: boolean): void;
};

const [NavigationMenuMenuContext, useNavigationMenuMenuContext] =
  createContext<NavigationMenuMenuContextValue>(NAVIGATION_MENU_MENU_NAME);

export {
  NAVIGATION_MENU_NAME,
  NAVIGATION_MENU_MENU_NAME,
  NavigationMenuMenuContext,
  useNavigationMenuMenuContext,
};
