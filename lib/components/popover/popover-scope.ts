import type { RefObject } from 'react';
import { createContext } from '@lib/utils';

const POPOVER_NAME = 'Popover';

/**
 * Context
 */
type PopoverContextValue = {
  triggerRef: RefObject<HTMLElement | null>;
  contentId: string;
  open: boolean;
  onOpenChange(open: boolean): void;
  onOpenToggle(): void;
};

const [PopoverContext, usePopoverContext] =
  createContext<PopoverContextValue>(POPOVER_NAME);

export { POPOVER_NAME, PopoverContext, usePopoverContext };
