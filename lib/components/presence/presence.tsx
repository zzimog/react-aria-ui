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
    useCallback((node: HTMLElement) => {
      if (node) {
        stylesRef.current = getComputedStyle(node);
      } else {
        stylesRef.current = null;
      }
      setNode(node);
    }, [])
  );

  useLayoutEffect(() => {
    const wasPresent = prevPresentRef.current;
    if (present !== wasPresent) {
      const styles = stylesRef.current;
      const currentAnimation = styles?.animationName || 'none';
      const prevAnimation = lastAnimationRef.current;

      if (present) {
        emitEvent('MOUNT');
      } else if (prevAnimation === 'none' || styles?.display === 'none') {
        emitEvent('UNMOUNT');
      } else {
        const isAnimating = currentAnimation !== prevAnimation;
        if (wasPresent && isAnimating) {
          emitEvent('WAIT_ANIMATION');
        } else {
          emitEvent('UNMOUNT');
        }
      }
    }

    prevPresentRef.current = present;
  }, [present, emitEvent]);

  useLayoutEffect(() => {
    if (node) {
      let timeoutId: number;

      const handleAnimationEnd = (event: AnimationEvent) => {
        const styles = stylesRef.current;
        const currentAnimation = styles?.animationName || 'none';
        const endedAnimation = CSS.escape(event.animationName);
        const isCurrentAnimation = currentAnimation.includes(endedAnimation);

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
          const animationName = stylesRef.current?.animationName || 'none';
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
    } else {
      emitEvent('UNMOUNT');
    }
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
      data-open={present}
      hidden={!isPresent}
      {...props}
    >
      {children}
    </Native.div>
  ) : null;
};

Presence.displayName = 'Presence';
