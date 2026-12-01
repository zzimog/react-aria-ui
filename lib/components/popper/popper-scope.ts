import { createContext } from '@lib/utils';

type Anchor = { getBoundingClientRect(): DOMRect };

type Side = 'top' | 'right' | 'bottom' | 'left';

type Align = 'start' | 'center' | 'end';

const POPPER_NAME = 'Popper';

/**
 * Context
 */
type PopperContextValue = {
  anchor?: Anchor | null;
  onAnchorChange(anchor: Anchor | null): void;
};

const [PopperContext, usePopperContext] =
  createContext<PopperContextValue>(POPPER_NAME);

export {
  type Anchor,
  type Side,
  type Align,
  POPPER_NAME,
  PopperContext,
  usePopperContext,
};
