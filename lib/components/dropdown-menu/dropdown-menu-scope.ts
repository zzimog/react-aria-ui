import type { RefObject } from 'react';
import { createContext } from '@lib/utils';

const DROPDOWN_MENU_NAME = 'DropdownMenu';

type DropdownMenuContextValue = {
  triggerRef: RefObject<HTMLElement | null>;
  contentRef: RefObject<HTMLElement | null>;
  openTimeoutRef: RefObject<number>;
  isKeyboardOpenRef: RefObject<boolean>;
  isNested: boolean;
  open: boolean;
  onOpenChange(open: boolean): void;
  onCloseAll(): void;
};

const [DropdownMenuContext, useDropdownMenuContext] =
  createContext<DropdownMenuContextValue>(DROPDOWN_MENU_NAME);

export { DROPDOWN_MENU_NAME, DropdownMenuContext, useDropdownMenuContext };
