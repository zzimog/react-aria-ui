import { Menu, Native, type NativeProps } from '@lib/components';
import { useControllableState } from '@lib/hooks';
import { MenubarItem } from './menubar-item';
import { MenubarMenu } from './menubar-menu';
import { MenubarMenuContent } from './menubar-menu-content';
import { MenubarMenuTrigger } from './menubar-menu-trigger';
import { MenubarContext } from './menubar-scope';

const MENUBAR_NAME = 'Menubar';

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
    ...props
  } = inProps;

  const [value, setValue] = useControllableState({
    prop: valueProp,
    defaultProp: defaultValue,
    onChange: onValueChange,
  });

  return (
    <MenubarContext value={value}>
      Current value: {value}
      <Menu
        asChild
        value={value}
        orientation="horizontal"
        onValueChange={setValue}
      >
        <Native.div
          role="menubar"
          {...props}
          onBlur={() => {
            /**
             * @todo Need to check if focus is outside React tree.
             */
            setValue('');
          }}
        />
      </Menu>
    </MenubarContext>
  );
};

Menubar.displayName = MENUBAR_NAME;
Menubar.Item = MenubarItem;
Menubar.Menu = MenubarMenu;
Menubar.MenuTrigger = MenubarMenuTrigger;
Menubar.MenuContent = MenubarMenuContent;
Menubar.Label = Menu.Label;
Menubar.Separator = Menu.Separator;
