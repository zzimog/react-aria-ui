import {
  useCallback,
  useEffect,
  useId,
  useRef,
  type KeyboardEvent,
} from 'react';
import { Native, type NativeProps } from '@lib/components';
import { useMergedRef } from '@lib/hooks';
import { composeHandlers, createBranch } from '@lib/utils';

const LayerStack: string[] = [];

const DISPLAY_NAME = 'DismissableLayer';

const [DismissableLayerBranch, useDismissableLayerBranch] =
  createBranch(DISPLAY_NAME);

type OutsideEvent<T> = CustomEvent<{
  defaultEvent: T;
  branches: Set<HTMLElement>;
}>;

type DismissEvent = KeyboardEvent | OutsideEvent<PointerEvent | FocusEvent>;

type DismissableLayerProps = NativeProps<'div'> & {
  onEscapeKeyDown?(event: KeyboardEvent): void;
  onPointerDownOutside?(event: OutsideEvent<PointerEvent>): void;
  onFocusOutside?(event: OutsideEvent<FocusEvent>): void;
  onOutside?(event: OutsideEvent<PointerEvent | FocusEvent>): void;
  onDismiss?(event: DismissEvent): void;
};

export const DismissableLayer = (inProps: DismissableLayerProps) => {
  const {
    ref,
    onEscapeKeyDown,
    onPointerDownOutside,
    onFocusOutside,
    onOutside,
    onDismiss,
    onKeyDown,
    onPointerDownCapture,
    onFocusCapture,
    onBlurCapture,
    ...props
  } = inProps;

  const nodeRef = useRef<HTMLElement>(null);
  const isPointerInsideReactTreeRef = useRef(false);
  const isFocusInsideReactTreeRef = useRef(false);

  const [branchRef, branchesRef] = useDismissableLayerBranch();

  const layerId = useId();
  useEffect(() => {
    LayerStack.unshift(layerId);
    return () => {
      const index = LayerStack.indexOf(layerId);
      if (index > -1) LayerStack.splice(index, 1);
    };
  }, [layerId]);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (layerId !== LayerStack[0]) return;
      if (event.key !== 'Escape') return;

      onEscapeKeyDown?.(event);
      if (!event.defaultPrevented && onDismiss) {
        onDismiss(event);
      }
    },
    [layerId, onEscapeKeyDown, onDismiss]
  );

  useEffect(() => {
    function handlePointerDown(event: PointerEvent) {
      const pointerInside = isPointerInsideReactTreeRef.current;
      isPointerInsideReactTreeRef.current = false;

      if (layerId === LayerStack[0]) {
        const node = nodeRef.current;
        const target = event.target as HTMLElement | null;
        if (node && !node.contains(target) && !pointerInside) {
          const type = `${DISPLAY_NAME}.outsidePointerDown`;
          const customEvent = new CustomEvent(type, {
            bubbles: false,
            cancelable: true,
            detail: {
              defaultEvent: event,
              branches: Array.from(branchesRef.current),
            },
          });

          onPointerDownOutside?.(customEvent);
          onOutside?.(customEvent);
          if (!customEvent.defaultPrevented && onDismiss) {
            onDismiss(customEvent);
          }
        }
      }
    }

    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [layerId, branchesRef, onPointerDownOutside, onOutside, onDismiss]);

  useEffect(() => {
    function handleFocusIn(event: FocusEvent) {
      if (layerId !== LayerStack[0]) return;

      const node = nodeRef.current;
      const target = event.target as HTMLElement | null;
      const focusInside = isFocusInsideReactTreeRef.current;
      if (node && !node.contains(target) && !focusInside) {
        const type = `${DISPLAY_NAME}.onOutsideFocusIn`;
        const customEvent = new CustomEvent(type, {
          cancelable: true,
          bubbles: false,
          detail: {
            defaultEvent: event,
            branches: branchesRef.current,
          },
        });

        onFocusOutside?.(customEvent);
        onOutside?.(customEvent);
        if (!customEvent.defaultPrevented && onDismiss) {
          onDismiss(customEvent);
        }
      }
    }

    document.addEventListener('focusin', handleFocusIn);
    return () => document.removeEventListener('focusin', handleFocusIn);
  }, [layerId, branchesRef, onFocusOutside, onOutside, onDismiss]);

  return (
    <DismissableLayerBranch value={branchesRef}>
      <Native.div
        ref={useMergedRef(ref, nodeRef, branchRef)}
        {...props}
        onKeyDown={composeHandlers(onKeyDown, handleKeyDown)}
        onPointerDownCapture={(event) => {
          onPointerDownCapture?.(event);
          isPointerInsideReactTreeRef.current = true;
        }}
        onFocusCapture={(event) => {
          onFocusCapture?.(event);
          isFocusInsideReactTreeRef.current = true;
        }}
        onBlurCapture={(event) => {
          onBlurCapture?.(event);
          isFocusInsideReactTreeRef.current = false;
        }}
      />
    </DismissableLayerBranch>
  );
};

DismissableLayer.displayName = DISPLAY_NAME;
