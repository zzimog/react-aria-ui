import { useCallback, useRef, type PropsWithChildren } from 'react';
import { DropdownMenu } from '@lib/components';
import { useControllableState } from '@lib/hooks';
import {
  MENUBAR_MENU_NAME,
  MenubarMenuContext,
  useMenubarContext,
  useMenubarMenuContext,
} from './menubar-scope';

type MenubarMenuProps = PropsWithChildren<{
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?(open: boolean): void;
}>;

export const MenubarMenu = (inProps: MenubarMenuProps) => {
  const {
    open: openProp,
    defaultOpen = false,
    onOpenChange,
    children,
  } = inProps;

  const triggerRef = useRef<HTMLElement>(null);

  const [open, setOpen] = useControllableState({
    prop: openProp,
    defaultProp: defaultOpen,
    onChange: onOpenChange,
  });

  const handleClose = useCallback(() => {
    setOpen(false);
  }, [setOpen]);

  /*const context =*/ useMenubarContext(MENUBAR_MENU_NAME);
  const subContext = useMenubarMenuContext();

  return (
    <MenubarMenuContext
      triggerRef={triggerRef}
      isNested={Boolean(subContext)}
      open={open}
      onOpenChange={setOpen}
      onClose={handleClose}
    >
      <DropdownMenu open={open} onOpenChange={setOpen}>
        {children}
      </DropdownMenu>
    </MenubarMenuContext>
  );
};

MenubarMenu.displayName = MENUBAR_MENU_NAME;
