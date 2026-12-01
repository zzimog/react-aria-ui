import { type ComponentPropsWithoutRef } from 'react';
import { Native, RovingGroup, type NativeProps } from '@lib/components';
import { useCallbackRef } from '@lib/hooks';
import { MenuGroup } from './menu-group';
import { MenuItem } from './menu-item';
import { MenuLabel } from './menu-label';
import { MENU_NAME, MenuContext, type Orientation } from './menu-scope';
import { MenuSeparator } from './menu-separator';

type RovingGroupProps = ComponentPropsWithoutRef<typeof RovingGroup>;

type MenuProps = NativeProps<'div'> & {
  orientation?: Orientation;
  value?: string;
  disabled?: boolean;
  onValueChange?(value: string): void;
  onItemSelect?(): void;
  onEntryFocus?: RovingGroupProps['onEntryFocus'];
};

export const Menu = (inProps: MenuProps) => {
  const {
    orientation = 'vertical',
    value,
    disabled = false,
    onValueChange,
    onItemSelect,
    onEntryFocus,
    ...props
  } = inProps;

  const handleItemSelect = useCallbackRef(onItemSelect);

  return (
    <MenuContext
      orientation={orientation}
      disabled={disabled}
      onItemSelect={handleItemSelect}
    >
      <RovingGroup
        asChild
        orientation={orientation}
        currentId={value}
        disabled={disabled}
        onCurrentIdChange={onValueChange}
        onEntryFocus={onEntryFocus}
      >
        <Native.div role="menu" {...props} />
      </RovingGroup>
    </MenuContext>
  );
};

Menu.displayName = MENU_NAME;
Menu.Item = MenuItem;
Menu.Group = MenuGroup;
Menu.Label = MenuLabel;
Menu.Separator = MenuSeparator;
