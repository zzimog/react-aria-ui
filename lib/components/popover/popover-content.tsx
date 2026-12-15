import { useEffect, useRef, type ComponentProps } from 'react';
import {
  DismissableLayer,
  FocusTrap,
  Native,
  Popper,
  Portal,
  Presence,
  type NativeProps,
} from '@lib/components';
import { useCallbackRef } from '@lib/hooks';
import { POPOVER_NAME, usePopoverContext } from './popover-scope';

const DISPLAY_NAME = `${POPOVER_NAME}.Content`;

type PopperContentProps = ComponentProps<typeof Popper.Content>;
type DismissableLayerProps = ComponentProps<typeof DismissableLayer>;
type FocusTrapProps = ComponentProps<typeof FocusTrap>;

type PopoverContentProps = NativeProps<'div'> &
  PopperContentProps & {
    loopFocus?: boolean;
    trapFocus?: boolean;
    onCloseFocus?(event: Event): void;
    onEscapeKeyDown?: DismissableLayerProps['onEscapeKeyDown'];
    onPointerDownOutside?: DismissableLayerProps['onPointerDownOutside'];
    onFocusOutside?: DismissableLayerProps['onFocusOutside'];
    onOutside?: DismissableLayerProps['onOutside'];
    onMountFocus?: FocusTrapProps['onMountFocus'];
    onUnmountFocus?: FocusTrapProps['onUnmountFocus'];
    onDismiss?(event: Event): void;
  };

export const PopoverContent = (inProps: PopoverContentProps) => {
  const {
    side,
    align,
    gap,
    padding,
    contain,
    loopFocus,
    trapFocus,
    onCloseFocus,
    onEscapeKeyDown,
    onPointerDownOutside,
    onFocusOutside,
    onOutside,
    onDismiss,
    onMountFocus,
    onUnmountFocus,
    ...props
  } = inProps;

  const context = usePopoverContext(DISPLAY_NAME);
  const { triggerRef, open, onOpenChange } = context;

  const rightClickOutRef = useRef(false);
  const focusOutTargetRef = useRef<HTMLElement>(null);
  const prevOpenRef = useRef(open);
  const handleCloseFocus = useCallbackRef(onCloseFocus);

  useEffect(() => {
    const trigger = triggerRef.current;
    const wasOpen = prevOpenRef.current === true;
    if (trigger && wasOpen && !open) {
      const type = `${DISPLAY_NAME}.onCloseFocus`;
      const options = { bubbles: false, cancelable: true };
      const event = new CustomEvent(type, options);

      const target = focusOutTargetRef.current;
      if (target) {
        target.addEventListener(type, handleCloseFocus, { once: true });
        target.dispatchEvent(event);
      } else {
        handleCloseFocus(event);
      }

      if (!event.defaultPrevented) {
        trigger.focus();
      }
    }

    prevOpenRef.current = open;
    focusOutTargetRef.current = null;
  }, [open, triggerRef, handleCloseFocus]);

  return (
    <Presence asChild present={open}>
      <Portal asChild>
        <Popper.Content
          asChild
          side={side}
          align={align}
          gap={gap}
          padding={padding}
          contain={contain}
        >
          <DismissableLayer
            asChild
            onEscapeKeyDown={onEscapeKeyDown}
            onPointerDownOutside={(event) => {
              onPointerDownOutside?.(event);
              if (event.defaultPrevented) return;

              const { defaultEvent } = event.detail;
              const { button, ctrlKey } = defaultEvent;
              const ctrlLeft = button === 0 && ctrlKey;
              rightClickOutRef.current = button === 2 || ctrlLeft;

              const target = defaultEvent.target as HTMLElement;
              if (triggerRef.current?.contains(target)) {
                event.preventDefault();
              }
            }}
            onFocusOutside={(event) => {
              onFocusOutside?.(event);
              if (event.defaultPrevented) return;

              const { defaultEvent } = event.detail;
              const target = defaultEvent.target as HTMLElement;
              if (!triggerRef.current?.contains(target)) {
                focusOutTargetRef.current = target;
              }

              event.preventDefault();
            }}
            onOutside={onOutside}
            onDismiss={() => {
              const type = `${DISPLAY_NAME}.onDismiss`;
              const opts = { bubbles: false, cancelable: true };
              const event = new CustomEvent(type, opts);

              onDismiss?.(event);
              if (!event.defaultPrevented) {
                onOpenChange(false);
              }
            }}
          >
            <FocusTrap
              asChild
              loop={loopFocus}
              trap={trapFocus && open}
              onMountFocus={onMountFocus}
              onUnmountFocus={(event) => {
                onUnmountFocus?.(event);
                event.preventDefault();
              }}
            >
              <Native.div {...props} />
            </FocusTrap>
          </DismissableLayer>
        </Popper.Content>
      </Portal>
    </Presence>
  );
};

PopoverContent.displayName = DISPLAY_NAME;
