import { DropdownMenu, Menu, Native, type NativeProps } from '@lib/components';
import { useControllableState } from '@lib/hooks';
import { MenubarContent } from './menubar-content';
import { MenubarItem } from './menubar-item';
import {
  MENUBAR_NAME,
  MenubarContext,
  useMenubarContext,
} from './menubar-scope';
import { MenubarTrigger } from './menubar-trigger';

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

  const context = useMenubarContext();

  return (
    <MenubarContext
      isNested={Boolean(context)}
      value={value}
      onValueChange={setValue}
    >
      <Menu orientation="horizontal" value={value} onValueChange={setValue}>
        <Native.div role="menubar" {...props} />
      </Menu>
    </MenubarContext>
  );
};

Menubar.displayName = MENUBAR_NAME;
Menubar.Menu = DropdownMenu;
Menubar.Item = MenubarItem;
Menubar.Trigger = MenubarTrigger;
Menubar.Content = MenubarContent;
