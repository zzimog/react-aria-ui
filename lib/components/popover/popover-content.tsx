import { type ComponentProps } from 'react';
import {
  DismissableLayer,
  FocusTrap,
  Native,
  Popper,
  Portal,
  Presence,
  type NativeProps,
} from '@lib/components';
import { POPOVER_NAME, usePopoverContext } from './popover-scope';

const DISPLAY_NAME = `${POPOVER_NAME}.Content`;

type PopperContentProps = ComponentProps<typeof Popper.Content>;
type DismissableLayerProps = ComponentProps<typeof DismissableLayer>;
type FocusTrapProps = ComponentProps<typeof FocusTrap>;

type PopoverContentProps = NativeProps<'div'> &
  PopperContentProps & {
    modal?: boolean;
    loopFocus?: boolean;
    onEscapeKeyDown?: DismissableLayerProps['onEscapeKeyDown'];
    onPointerDownOutside?: DismissableLayerProps['onPointerDownOutside'];
    onFocusOutside?: DismissableLayerProps['onFocusOutside'];
    onOutside?: DismissableLayerProps['onOutside'];
    onDismiss?: DismissableLayerProps['onDismiss'];
    onMountFocus?: FocusTrapProps['onMountFocus'];
    onUnmountFocus?: FocusTrapProps['onUnmountFocus'];
  };

export const PopoverContent = (inProps: PopoverContentProps) => {
  const {
    modal,
    side,
    align,
    gap,
    padding,
    contain,
    loopFocus,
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
  const { triggerRef, contentId, open, onOpenChange } = context;

  const content = (
    <Presence asChild present={open}>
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
          onEscapeKeyDown={(event) => {
            onEscapeKeyDown?.(event);
            if (!event.defaultPrevented) {
              const trigger = triggerRef.current;
              setTimeout(() => trigger?.focus());
            }
          }}
          onPointerDownOutside={(event) => {
            onPointerDownOutside?.(event);
            if (!event.defaultPrevented) {
              const { defaultEvent } = event.detail;
              const target = defaultEvent.target as HTMLElement;
              if (triggerRef.current?.contains(target)) {
                // Prevent dismiss when click on trigger.
                event.preventDefault();
                // Prevent trigger receiving focus from pointer down.
                defaultEvent.preventDefault();
              }
            }
          }}
          onFocusOutside={onFocusOutside}
          onOutside={onOutside}
          onDismiss={(event) => {
            onDismiss?.(event);
            if (!event.defaultPrevented) {
              onOpenChange(false);
            }
          }}
        >
          <FocusTrap
            asChild
            loop={loopFocus}
            trap={modal && open}
            onMountFocus={onMountFocus}
            onUnmountFocus={(event) => {
              onUnmountFocus?.(event);
              event.preventDefault();
            }}
          >
            <Native.div role="dialog" id={contentId} {...props} />
          </FocusTrap>
        </DismissableLayer>
      </Popper.Content>
    </Presence>
  );

  return modal ? <Portal asChild>{content}</Portal> : content;
};

PopoverContent.displayName = DISPLAY_NAME;
