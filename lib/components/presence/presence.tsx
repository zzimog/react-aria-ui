import {
  useCallback,
  useLayoutEffect,
  useRef,
  useState,
  type ReactElement,
} from 'react';
import { Native, type NativeProps } from '@lib/components';
import { useMergedRef } from '@lib/hooks';
import { usePresenceState } from './use-presence-state';

type PresenceProps = NativeProps<'div'> & {
  present?: boolean;
  forceMount?: boolean;
  children: ReactElement | ((props: { present: boolean }) => ReactElement);
};

export const Presence = (inProps: PresenceProps) => {
  const { ref, present, forceMount, children, ...props } = inProps;

  const [node, setNode] = useState<HTMLElement | null>(null);

  const initialState = present ? 'mounted' : 'unmounted';
  const [state, emitEvent] = usePresenceState(initialState);

  const stylesRef = useRef<CSSStyleDeclaration>(null);
  const prevPresentRef = useRef(present);
  const lastAnimationRef = useRef('none');

  const isPresent = ['mounted', 'unmounting'].includes(state);
  const shouldRender = isPresent || forceMount;

  const mergedRef = useMergedRef(
    ref,
    setNode,
    useCallback((node: HTMLElement) => {
      if (!node) return;
      stylesRef.current = getComputedStyle(node);
    }, [])
  );

  useLayoutEffect(() => {
    const wasPresent = prevPresentRef.current;
    if (present !== wasPresent) {
      if (present) {
        emitEvent('MOUNT');
      } else {
        const styles = stylesRef.current;
        const animation = styles?.animationName || 'none';
        const isVisible = styles?.display !== 'none';
        const hasAnimation = animation !== 'none';

        if (isVisible && hasAnimation) {
          emitEvent('WAIT_ANIMATION');
        } else {
          emitEvent('UNMOUNT');
        }
      }
    }

    prevPresentRef.current = present;
  }, [present, emitEvent]);

  useLayoutEffect(() => {
    if (!node) return;
    let timeoutId: number;

    const handleAnimationEnd = (event: AnimationEvent) => {
      const styles = stylesRef.current;
      const endedAnimation = CSS.escape(event.animationName);
      const isCurrentAnimation = styles?.animationName.includes(endedAnimation);
      if (event.target === node && isCurrentAnimation) {
        emitEvent('ANIMATION_END');

        if (!prevPresentRef.current) {
          const originalFillMode = node.style.animationFillMode;
          node.style.animationFillMode = 'forwards';
          timeoutId = setTimeout(() => {
            if (node.style.animationFillMode === 'forwards') {
              node.style.animationFillMode = originalFillMode;
            }
          });
        }
      }
    };

    const handleAnimationStart = (event: AnimationEvent) => {
      if (event.target === node) {
        const styles = stylesRef.current;
        const animationName = styles?.animationName ?? event.animationName;
        lastAnimationRef.current = animationName;
      }
    };

    node.addEventListener('animationstart', handleAnimationStart);
    node.addEventListener('animationcancel', handleAnimationEnd);
    node.addEventListener('animationend', handleAnimationEnd);
    return () => {
      clearTimeout(timeoutId);
      node.removeEventListener('animationstart', handleAnimationStart);
      node.removeEventListener('animationcancel', handleAnimationEnd);
      node.removeEventListener('animationend', handleAnimationEnd);
    };
  }, [node, emitEvent]);

  if (typeof children === 'function') {
    return (
      <Native.div asChild ref={mergedRef} {...props}>
        {children({ present: isPresent })}
      </Native.div>
    );
  }

  return shouldRender ? (
    <Native.div
      ref={mergedRef}
      aria-hidden={present ? undefined : true}
      data-open={present}
      hidden={!isPresent}
      {...props}
    >
      {children}
    </Native.div>
  ) : null;
};

Presence.displayName = 'Presence';
