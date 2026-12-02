import { useRef } from 'react';
import { Menu, Native, type NativeProps } from '@lib/components';
import { useControllableState } from '@lib/hooks';
import { MenubarItem } from './menubar-item';
import { MenubarMenu } from './menubar-menu';
import { MenubarMenuContent } from './menubar-menu-content';
import { MenubarTrigger } from './menubar-menu-trigger';
import {
  MENUBAR_NAME,
  MenubarContext,
  useMenubarCollectionRoot,
} from './menubar-scope';

type MenubarProps = NativeProps<'div'> & {
  value?: string;
  defaultValue?: string;
  onValueChange?(value: string): void;
};

export const Menubar = (inProps: MenubarProps) => {
  const {
    value: valueProp,
    defaultValue = '',
    onValueChange,
    onKeyDown,
    ...props
  } = inProps;

  const [value, setValue] = useControllableState({
    prop: valueProp,
    defaultProp: defaultValue,
    onChange: onValueChange,
  });

  const [MenubarCollection, getItems] = useMenubarCollectionRoot();
  const isOpenRef = useRef(false);

  return (
    <MenubarContext
      isOpenRef={isOpenRef}
      value={value}
      onValueChange={setValue}
    >
      <MenubarCollection>
        <div>Value: {value}</div>
        <Menu
          asChild
          orientation="horizontal"
          value={value}
          onValueChange={setValue}
        >
          <Native.div
            role="menubar"
            {...props}
            onKeyDown={(event) => {
              onKeyDown?.(event);
              if (event.defaultPrevented) return;

              const KEYS = ['ArrowLeft', 'ArrowRight'];
              if (KEYS.includes(event.key)) {
                event.preventDefault();

                const items = getItems().filter((i) => !i.disabled);
                console.log(items);
              }
            }}
          />
        </Menu>
      </MenubarCollection>
    </MenubarContext>
  );
};

Menubar.displayName = MENUBAR_NAME;
Menubar.Item = MenubarItem;
Menubar.Menu = MenubarMenu;
Menubar.MenuTrigger = MenubarTrigger;
Menubar.MenuContent = MenubarMenuContent;
