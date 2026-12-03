import { Native, Popper, type NativeProps } from '@lib/components';
import { useMergedRef } from '@lib/hooks';
import { composeHandlers } from '@lib/utils';
import { POPOVER_NAME, usePopoverContext } from './popover-scope';

const DISPLAY_NAME = `${POPOVER_NAME}.Trigger`;

type PopoverTriggerProps = NativeProps<'button'>;

export const PopoverTrigger = (inProps: PopoverTriggerProps) => {
  const { ref, onPointerDown, ...props } = inProps;

  const context = usePopoverContext(DISPLAY_NAME);
  const { triggerRef, open, onOpenChange } = context;

  return (
    <Popper.Anchor asChild>
      <Native.button
        ref={useMergedRef(ref, triggerRef)}
        aria-expanded={open}
        {...props}
        onPointerDown={composeHandlers(onPointerDown, () => {
          onOpenChange(!open);
        })}
      />
    </Popper.Anchor>
  );
};

PopoverTrigger.displayName = DISPLAY_NAME;
