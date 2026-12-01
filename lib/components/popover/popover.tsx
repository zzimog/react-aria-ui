import { useRef, type PropsWithChildren } from 'react';
import { Popper } from '@lib/components';
import { useControllableState } from '@lib/hooks';
import { PopoverContent } from './popover-content';
import { POPOVER_NAME, PopoverContext } from './popover-scope';
import { PopoverTrigger } from './popover-trigger';

type PopoverProps = PropsWithChildren<{
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?(open: boolean): void;
}>;

export const Popover = (inProps: PopoverProps) => {
  const {
    open: openProp,
    defaultOpen = false,
    children,
    onOpenChange,
  } = inProps;

  const triggerRef = useRef<HTMLElement>(null);

  const [open, setOpen] = useControllableState({
    prop: openProp,
    defaultProp: defaultOpen,
    onChange: onOpenChange,
  });

  return (
    <PopoverContext triggerRef={triggerRef} open={open} onOpenChange={setOpen}>
      <Popper>{children}</Popper>
    </PopoverContext>
  );
};

Popover.displayName = POPOVER_NAME;
Popover.Trigger = PopoverTrigger;
Popover.Content = PopoverContent;
