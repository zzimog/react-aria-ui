import { DropdownMenu, type NativeProps } from '@lib/components';
import {
  MENUBAR_CONTENT_NAME,
  MenubarContentContext,
  useMenubarContext,
  useMenubarMenuContext,
} from './menubar-scope';

type MenubarContentProps = NativeProps<'div'>;

export const MenubarContent = (props: MenubarContentProps) => {
  const context = useMenubarContext(MENUBAR_CONTENT_NAME);
  const menuContext = useMenubarMenuContext(MENUBAR_CONTENT_NAME);

  return (
    <MenubarContentContext>
      <DropdownMenu.Content
        {...props}
        onCloseFocus={(event) => {
          if (context.value !== menuContext.value) {
            event.preventDefault();
          }
        }}
      />
    </MenubarContentContext>
  );
};

MenubarContent.displayName = MENUBAR_CONTENT_NAME;
