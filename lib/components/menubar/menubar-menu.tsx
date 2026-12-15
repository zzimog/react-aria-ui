import { useCallback, useId, useState, type PropsWithChildren } from 'react';
import { DropdownMenu } from '@lib/components';
import {
  MENUBAR_MENU_NAME,
  MenubarMenuContext,
  useMenubarContext,
  useMenubarMenuContext,
} from './menubar-scope';

type MenubarMenuProps = PropsWithChildren<{
  value?: string;
}>;

export const MenubarMenu = (inProps: MenubarMenuProps) => {
  const { value: valueProp, ...props } = inProps;

  const [nestedOpen, setNestedOpen] = useState(false);

  const context = useMenubarContext(MENUBAR_MENU_NAME);
  const menuContext = useMenubarMenuContext();
  const isNested = Boolean(menuContext);

  const autoValue = useId();
  const value = valueProp || autoValue;
  const open = isNested ? nestedOpen : context.value === value;

  const handleOpenChange = useCallback(
    (open: boolean) => {
      if (isNested) {
        setNestedOpen(open);
        return;
      }

      if (open) context.onValueChange(value);
      else if (context.value === value) context.onValueChange('');
    },
    [isNested, value, context]
  );

  return (
    <MenubarMenuContext value={value} onOpenChange={handleOpenChange}>
      <DropdownMenu open={open} {...props} onOpenChange={handleOpenChange} />
    </MenubarMenuContext>
  );
};

MenubarMenu.displayName = MENUBAR_MENU_NAME;
