import { useCallback, useRef, type PropsWithChildren } from 'react';
import { Menu, Popover } from '@lib/components';
import { useCallbackRef, useControllableState } from '@lib/hooks';
import { DropdownMenuContent } from './dropdown-menu-content';
import {
  DROPDOWN_MENU_NAME,
  DropdownMenuContext,
  useDropdownMenuContext,
} from './dropdown-menu-scope';
import { DropdownMenuTrigger } from './dropdown-menu-trigger';

const DISPLAY_NAME = DROPDOWN_MENU_NAME;

type DropdownMenuProps = PropsWithChildren<{
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?(open: boolean): void;
  onOpen?(): void;
  onClose?(): void;
}>;

export const DropdownMenu = (inProps: DropdownMenuProps) => {
  const {
    open: openProp,
    defaultOpen = false,
    onOpenChange,
    onOpen,
    onClose,
    children,
  } = inProps;

  const [open, setOpen] = useControllableState({
    prop: openProp,
    defaultProp: defaultOpen,
    onChange: onOpenChange,
  });

  const context = useDropdownMenuContext();

  const triggerRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLElement>(null);
  const openTimeoutRef = useRef(0);
  const isKeyboardOpenRef = useRef(false);

  const handleOpen = useCallbackRef(onOpen);
  const handleClose = useCallbackRef(onClose);

  const handleOpenChange = useCallback(
    (open: boolean) => {
      setOpen(open);

      if (open) handleOpen();
      else {
        handleClose();
        isKeyboardOpenRef.current = false;
        clearTimeout(openTimeoutRef.current);
      }
    },
    [setOpen, handleOpen, handleClose]
  );

  const handleCloseAll = useCallback(() => {
    handleOpenChange(false);
    context?.onCloseAll();
  }, [context, handleOpenChange]);

  return (
    <DropdownMenuContext
      triggerRef={triggerRef}
      contentRef={contentRef}
      openTimeoutRef={openTimeoutRef}
      isKeyboardOpenRef={isKeyboardOpenRef}
      isNested={Boolean(context)}
      open={open}
      onOpenChange={handleOpenChange}
      onCloseAll={handleCloseAll}
    >
      <Popover open={open} onOpenChange={setOpen}>
        {children}
      </Popover>
    </DropdownMenuContext>
  );
};

DropdownMenu.displayName = DISPLAY_NAME;
DropdownMenu.Trigger = DropdownMenuTrigger;
DropdownMenu.Content = DropdownMenuContent;
DropdownMenu.Item = Menu.Item;
DropdownMenu.Group = Menu.Group;
DropdownMenu.Label = Menu.Label;
DropdownMenu.Separator = Menu.Separator;

DropdownMenu.Item.displayName = `${DISPLAY_NAME}.Item`;
DropdownMenu.Group.displayName = `${DISPLAY_NAME}.Group`;
DropdownMenu.Label.displayName = `${DISPLAY_NAME}.Label`;
DropdownMenu.Separator.displayName = `${DISPLAY_NAME}.Separator`;
