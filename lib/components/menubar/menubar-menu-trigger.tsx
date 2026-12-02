import { DropdownMenu, type NativeProps } from '@lib/components';
import { MenubarItem } from './menubar-item';
import {
  MENUBAR_NAME,
  useMenubarContext,
  useMenubarMenuContext,
} from './menubar-scope';

const DISPLAY_NAME = `${MENUBAR_NAME}.MenuTrigger`;

type MenubarTriggerProps = NativeProps<'button'>;

export const MenubarTrigger = (inProps: MenubarTriggerProps) => {
  const { ...props } = inProps;

  /*const context =*/ useMenubarContext(DISPLAY_NAME);
  //const { isOpenRef } = context;

  const menuContext = useMenubarMenuContext(DISPLAY_NAME);
  const { onOpenChange } = menuContext;

  return (
    <DropdownMenu.Trigger asChild>
      <MenubarItem
        {...props}
        onPointerEnter={() => {
          onOpenChange(true);
        }}
      />
    </DropdownMenu.Trigger>
  );
};

MenubarTrigger.displayName = DISPLAY_NAME;
