import { DropdownMenu, type NativeProps } from '@lib/components';
import { MenubarItem } from './menubar-item';
import { MENUBAR_NAME, useMenubarContext } from './menubar-scope';

const DISPLAY_NAME = `${MENUBAR_NAME}.Trigger`;

type MenubarTriggerProps = NativeProps<'button'>;

export const MenubarTrigger = (props: MenubarTriggerProps) => {
  useMenubarContext(DISPLAY_NAME);

  return (
    <DropdownMenu.Trigger asChild>
      <MenubarItem {...props} />
    </DropdownMenu.Trigger>
  );
};

MenubarTrigger.displayName = DISPLAY_NAME;
