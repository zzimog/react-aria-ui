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
      console.log(value, 'open:', open, 'value:', context.value);

      if (isNested) setNestedOpen(open);
      else {
        if (open) context.onValueChange(value);
        else context.onValueChange('');
      }
    },
    [isNested, value, context]
  );

  return (
    <MenubarMenuContext value={value} onOpenChange={handleOpenChange}>
      <DropdownMenu open={open} onOpenChange={handleOpenChange} {...props} />
    </MenubarMenuContext>
  );
};

MenubarMenu.displayName = MENUBAR_MENU_NAME;
