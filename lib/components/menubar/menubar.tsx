import { Menu, Native, type NativeProps } from '@lib/components';
import { useControllableState } from '@lib/hooks';
import { MenubarContext, useMenubarContext } from './menubar-scope';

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
      <Menu value={value} onValueChange={setValue}>
        <Native.div role="menubar" {...props} />
      </Menu>
    </MenubarContext>
  );
};
