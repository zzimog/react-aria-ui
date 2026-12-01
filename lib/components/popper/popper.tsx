import { useState, type PropsWithChildren } from 'react';
import { PopperAnchor } from './popper-anchor';
import { PopperContent } from './popper-content';
import { POPPER_NAME, PopperContext, type Anchor } from './popper-scope';
import { useVirtualAnchor } from './use-virtual-anchor';

type PopperProps = PropsWithChildren;

export const Popper = (inProps: PopperProps) => {
  const { children } = inProps;

  const [anchor, setAnchor] = useState<Anchor | null>(null);

  return (
    <PopperContext anchor={anchor} onAnchorChange={setAnchor}>
      {children}
    </PopperContext>
  );
};

Popper.displayName = POPPER_NAME;
Popper.Anchor = PopperAnchor;
Popper.Content = PopperContent;
Popper.useVirtualAnchor = useVirtualAnchor;
