import { useCallback, useRef, type PropsWithChildren } from 'react';
import { Menu, Popover } from '@lib/components';
import { useControllableState } from '@lib/hooks';
import { DropdownMenuContent } from './dropdown-menu-content';
import {
  DROPDOWN_MENU_NAME,
  DropdownMenuContext,
  useDropdownMenuContext,
} from './dropdown-menu-scope';
import { DropdownMenuTrigger } from './dropdown-menu-trigger';

type DropdownMenuProps = PropsWithChildren<{
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?(open: boolean): void;
}>;

export const DropdownMenu = (inProps: DropdownMenuProps) => {
  const {
    open: openProp,
    defaultOpen = false,
    onOpenChange,
    children,
  } = inProps;

  const [open, setOpen] = useControllableState({
    prop: openProp,
    defaultProp: defaultOpen,
    onChange: onOpenChange,
  });

  const triggerRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLElement>(null);
  const openTimeoutRef = useRef(0);
  const isKeyboardOpenRef = useRef(false);

  const parentContext = useDropdownMenuContext();
  const isNested = Boolean(parentContext);
  const mergedOpen = isNested ? parentContext!.open && open : open;

  const handleOpenChange = useCallback(
    (open: boolean) => {
      if (!open) {
        isKeyboardOpenRef.current = false;
        clearTimeout(openTimeoutRef.current);
      }
      setOpen(open);
    },
    [setOpen]
  );

  const handleCloseAll = useCallback(() => {
    handleOpenChange(false);
    parentContext?.onCloseAll();
  }, [parentContext, handleOpenChange]);

  return (
    <DropdownMenuContext
      triggerRef={triggerRef}
      contentRef={contentRef}
      openTimeoutRef={openTimeoutRef}
      isKeyboardOpenRef={isKeyboardOpenRef}
      nested={isNested}
      open={mergedOpen}
      onOpenChange={handleOpenChange}
      onCloseAll={handleCloseAll}
    >
      <Popover open={open} onOpenChange={setOpen}>
        {children}
      </Popover>
    </DropdownMenuContext>
  );
};

DropdownMenu.displayName = DROPDOWN_MENU_NAME;
DropdownMenu.Trigger = DropdownMenuTrigger;
DropdownMenu.Content = DropdownMenuContent;

DropdownMenu.Item = Menu.Item;
DropdownMenu.Item.displayName = `${DROPDOWN_MENU_NAME}.Item`;

DropdownMenu.Group = Menu.Group;
DropdownMenu.Group.displayName = `${DROPDOWN_MENU_NAME}.Group`;

DropdownMenu.Label = Menu.Label;
DropdownMenu.Label.displayName = `${DROPDOWN_MENU_NAME}.Label`;

DropdownMenu.Separator = Menu.Separator;
DropdownMenu.Separator.displayName = `${DROPDOWN_MENU_NAME}.Separator`;
