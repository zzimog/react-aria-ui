import { Native, Popper, type NativeProps } from '@lib/components';
import { useMergedRef } from '@lib/hooks';
import { composeHandlers } from '@lib/utils';
import { POPOVER_NAME, usePopoverContext } from './popover-scope';

const DISPLAY_NAME = `${POPOVER_NAME}.Trigger`;

type PopoverTriggerProps = NativeProps<'button'>;

export const PopoverTrigger = (inProps: PopoverTriggerProps) => {
  const { ref, onClick, ...props } = inProps;

  const context = usePopoverContext(DISPLAY_NAME);
  const { triggerRef, contentId, open, onOpenToggle } = context;

  return (
    <Popper.Anchor asChild>
      <Native.button
        ref={useMergedRef(ref, triggerRef)}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={open ? contentId : undefined}
        {...props}
        onClick={composeHandlers(onClick, onOpenToggle)}
      />
    </Popper.Anchor>
  );
};

PopoverTrigger.displayName = DISPLAY_NAME;
