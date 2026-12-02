import { useCallback, useState, type PropsWithChildren } from 'react';
import { DropdownMenu } from '@lib/components';
import {
  MENUBAR_MENU_NAME,
  MenubarMenuContext,
  useMenubarContext,
  useMenubarMenuContext,
} from './menubar-scope';

type MenubarMenuProps = PropsWithChildren;

export const MenubarMenu = (inProps: MenubarMenuProps) => {
  const [open, setOpen] = useState(false);

  const context = useMenubarContext(MENUBAR_MENU_NAME);
  const { isOpenRef } = context;

  const menuContext = useMenubarMenuContext();
  const isNested = Boolean(menuContext);

  const handleOpenChange = useCallback(
    (open: boolean) => {
      isOpenRef.current = open;
      setOpen(open);
    },
    [isOpenRef]
  );

  return (
    <MenubarMenuContext open={open} onOpenChange={handleOpenChange}>
      <DropdownMenu
        open={open}
        onOpenChange={handleOpenChange}
        {...inProps}
        onClose={() => {
          if (isNested) return;

          console.log('menu close');
        }}
      />
    </MenubarMenuContext>
  );
};

MenubarMenu.displayName = MENUBAR_MENU_NAME;
