import { Menu, type NativeProps } from '@lib/components';
import {
  MENUBAR_NAME,
  useMenubarContentContext,
  useMenubarContext,
} from './menubar-scope';

const DISPLAY_NAME = `${MENUBAR_NAME}.Item`;

type MenubarItemProps = NativeProps<'button'>;

export const MenubarItem = (inProps: MenubarItemProps) => {
  const { onPointerOver, ...props } = inProps;

  /*const context =*/ useMenubarContext(DISPLAY_NAME);
  const contentContext = useMenubarContentContext();
  const isNested = Boolean(contentContext);

  return (
    <Menu.Item
      {...props}
      onPointerOver={(event) => {
        onPointerOver?.(event);
        if (!isNested) event.preventDefault();
      }}
    />
  );
};

MenubarItem.displayName = DISPLAY_NAME;
