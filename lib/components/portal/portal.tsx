import { useLayoutEffect, useState, type PropsWithChildren } from 'react';
import { createPortal } from 'react-dom';

type PortalProps = PropsWithChildren<{
  container?: Element | DocumentFragment | null;
}>;

export const Portal = (inProps: PortalProps) => {
  const { container: containerProp, children } = inProps;

  const [mounted, setMounted] = useState(false);
  const defaultContainer = globalThis.document.body;
  const container = containerProp || (mounted && defaultContainer);

  // eslint-disable-next-line react-hooks/set-state-in-effect
  useLayoutEffect(() => setMounted(true), []);

  return container ? createPortal(children, container) : null;
};

Portal.displayName = 'Portal';
