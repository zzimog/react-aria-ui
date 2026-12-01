import { Menu, Native, type NativeProps } from '@lib/components';
import { MENUBAR_NAME, useMenubarContext } from './menubar-scope';

const DISPLAY_NAME = `${MENUBAR_NAME}.Item`;

type MenubarItemProps = NativeProps<'button'>;

export const MenubarItem = (inProps: MenubarItemProps) => {
  const { onPointerOver, ...props } = inProps;

  const { value } = useMenubarContext(DISPLAY_NAME);
  const hasValue = Boolean(value);

  return (
    <Menu.Item asChild disabled={props.disabled}>
      <Native.button
        {...props}
        onPointerOver={(event) => {
          onPointerOver?.(event);
          if (!hasValue) {
            //event.preventDefault();
          }
        }}
      />
    </Menu.Item>
  );
};

MenubarItem.displayName = DISPLAY_NAME;
