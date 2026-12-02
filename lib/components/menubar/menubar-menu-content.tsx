import { DropdownMenu, type NativeProps } from '@lib/components';
import {
  MENUBAR_MENU_CONTENT_NAME,
  MenubarMenuContentContext,
  useMenubarContext,
  useMenubarMenuContext,
} from './menubar-scope';

type MenubarContentProps = NativeProps<'div'>;

export const MenubarMenuContent = (props: MenubarContentProps) => {
  useMenubarContext(MENUBAR_MENU_CONTENT_NAME);
  useMenubarMenuContext(MENUBAR_MENU_CONTENT_NAME);

  return (
    <MenubarMenuContentContext>
      <DropdownMenu.Content {...props} trapFocus={false} />
    </MenubarMenuContentContext>
  );
};

MenubarMenuContent.displayName = MENUBAR_MENU_CONTENT_NAME;
