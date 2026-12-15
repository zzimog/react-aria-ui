import { DropdownMenu, type NativeProps } from '@lib/components';
import {
  MENUBAR_CONTENT_NAME,
  MenubarContentContext,
  useMenubarContext,
  useMenubarMenuContext,
} from './menubar-scope';

type MenubarContentProps = NativeProps<'div'>;

export const MenubarContent = (props: MenubarContentProps) => {
  const { value } = useMenubarContext(MENUBAR_CONTENT_NAME);
  useMenubarMenuContext(MENUBAR_CONTENT_NAME);

  return (
    <MenubarContentContext>
      <DropdownMenu.Content
        {...props}
        onCloseFocus={(event) => {
          if (!value) return;
          event.preventDefault();
        }}
      />
    </MenubarContentContext>
  );
};

MenubarContent.displayName = MENUBAR_CONTENT_NAME;
