import { useId, type ComponentProps } from 'react';
import { Menu, type NativeProps } from '@lib/components';
import {
  MENUBAR_NAME,
  MenubarCollectionItem,
  useMenubarContext,
  useMenubarMenuContentContext,
} from './menubar-scope';

const DISPLAY_NAME = `${MENUBAR_NAME}.Item`;

type MenubarItemProps = NativeProps<'button'>;

export const MenubarItem = (inProps: MenubarItemProps) => {
  const { onPointerOver, ...props } = inProps;

  const context = useMenubarContext(DISPLAY_NAME);
  const { isOpenRef } = context;

  const menuContentContext = useMenubarMenuContentContext();
  const isMenuItem = Boolean(menuContentContext);

  const autoId = useId();
  const disabled = props.disabled || false;

  return (
    <MenubarItemWrapper wrap={!isMenuItem} disabled={disabled}>
      <Menu.Item
        id={props.id || autoId}
        disabled={disabled}
        {...props}
        onPointerOver={(event) => {
          onPointerOver?.(event);
          const menuOpen = isOpenRef.current;
          if (!isMenuItem || !menuOpen) {
            //event.preventDefault();
          }
        }}
      />
    </MenubarItemWrapper>
  );
};

type MenubarCollectionItemData = ComponentProps<typeof MenubarCollectionItem>;
type MenubarItemWrapperProps = MenubarCollectionItemData & {
  wrap: boolean;
};

const MenubarItemWrapper = (inProps: MenubarItemWrapperProps) => {
  const { wrap, ...props } = inProps;
  return wrap ? <MenubarCollectionItem {...props} /> : props.children;
};

MenubarItem.displayName = DISPLAY_NAME;
