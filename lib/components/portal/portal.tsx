import { useLayoutEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Native, type NativeProps } from '@lib/components';

type PortalProps = NativeProps<'div'> & {
  container?: Element | DocumentFragment | null;
};

export const Portal = (inProps: PortalProps) => {
  const { container: containerProp, ...props } = inProps;

  const [mounted, setMounted] = useState(false);
  const defaultContainer = globalThis.document.body;
  const container = containerProp || (mounted && defaultContainer);

  // eslint-disable-next-line react-hooks/set-state-in-effect
  useLayoutEffect(() => setMounted(true), []);

  return container ? createPortal(<Native.div {...props} />, container) : null;
};

Portal.displayName = 'Portal';
